import { useEffect, useState } from "react";
import axios from "../api/axios";
import "../styles/profile.css";

const DEFAULT_PROFILE = {
  name: "",
  email: "",
  phone: "",
  avatarDataUrl: "",
};

const readProfile = (userId) => {
  if (!userId) return { ...DEFAULT_PROFILE };
  const stored = localStorage.getItem(`userProfile:${userId}`);
  return stored ? { ...DEFAULT_PROFILE, ...JSON.parse(stored) } : { ...DEFAULT_PROFILE };
};

export default function Profile() {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [userId, setUserId] = useState("");
  const [analytics, setAnalytics] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(DEFAULT_PROFILE);
  const [avatarError, setAvatarError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await axios.get("/api/users/profile");
        const fresh = res.data?.user || { ...DEFAULT_PROFILE };
        const local = readProfile(fresh.id);
        const merged = {
          name: fresh.name || local.name || "",
          email: fresh.email || local.email || "",
          phone: fresh.phone || local.phone || "",
          avatarDataUrl: fresh.avatarDataUrl || local.avatarDataUrl || "",
        };
        setProfile(merged);
        setUserId(fresh.id || "");
        setForm(merged);
        localStorage.setItem("user", JSON.stringify({
          id: fresh.id,
          name: fresh.name,
          email: fresh.email,
          role: fresh.role,
          premium: fresh.premium,
        }));
        if (
          fresh.id &&
          (merged.name !== (fresh.name || "") ||
            merged.phone !== (fresh.phone || "") ||
            merged.avatarDataUrl !== (fresh.avatarDataUrl || ""))
        ) {
          try {
            await axios.put("/api/users/profile", {
              name: merged.name,
              phone: merged.phone,
              avatarDataUrl: merged.avatarDataUrl,
            });
          } catch {
            // Ignore sync errors.
          }
        }
        if (fresh.id) {
          localStorage.setItem(`userProfile:${fresh.id}`, JSON.stringify(merged));
        }
      } catch {
        try {
          const user = JSON.parse(localStorage.getItem("user"));
          const next = readProfile(user?.id);
          setProfile(next);
          setForm(next);
        } catch {
          setProfile({ ...DEFAULT_PROFILE });
          setForm({ ...DEFAULT_PROFILE });
        }
      }
    };
    loadProfile();
  }, []);

  useEffect(() => {
    const loadAnalytics = async () => {
      if (!userId) return;
      try {
        const res = await axios.get(`/api/analytics/summary/${userId}`);
        setAnalytics(res.data || null);
      } catch {
        setAnalytics(null);
      }
    };
    loadAnalytics();
  }, [userId]);

  const avatarSrc = profile.avatarDataUrl || "https://i.pravatar.cc/120";

  const handleFile = (file) => {
    if (!file) return;
    if (file.size > 800 * 1024) {
      setAvatarError("Avatar image must be under 800 KB.");
      return;
    }
    setAvatarError("");
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, avatarDataUrl: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const saveProfile = async () => {
    try {
      const res = await axios.put("/api/users/profile", {
        name: form.name,
        phone: form.phone,
        avatarDataUrl: form.avatarDataUrl,
      });
      const fresh = res.data?.user || form;
      setProfile({
        name: fresh.name || "",
        email: fresh.email || form.email,
        phone: fresh.phone || "",
        avatarDataUrl: fresh.avatarDataUrl || "",
      });
      setForm({
        name: fresh.name || "",
        email: fresh.email || form.email,
        phone: fresh.phone || "",
        avatarDataUrl: fresh.avatarDataUrl || "",
      });
      localStorage.setItem("user", JSON.stringify({
        id: fresh.id,
        name: fresh.name,
        email: fresh.email,
        role: fresh.role,
        premium: fresh.premium,
      }));
      if (fresh.id) {
        localStorage.setItem(`userProfile:${fresh.id}`, JSON.stringify({
          name: fresh.name || "",
          email: fresh.email || "",
          phone: fresh.phone || "",
          avatarDataUrl: fresh.avatarDataUrl || "",
        }));
      }
      setEditing(false);
    } catch {
      // Fallback to local save if API fails.
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user?.id) return;
        localStorage.setItem(`userProfile:${user.id}`, JSON.stringify(form));
        setProfile(form);
        setEditing(false);
      } catch {
        return;
      }
    }
  };

  const eraseLocalData = async () => {
    const ok = window.confirm(
      "Erase all saved data for this account on this device? You will need to login again."
    );
    if (!ok) return;
    try {
      await axios.post("/api/users/reset-data");
    } catch {
      // Continue with local cleanup even if server reset fails.
    }
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className="profile">
      <div className="profile-card">
        <img src={avatarSrc} alt="avatar" className="profile-avatar" />

        {!editing ? (
          <>
            <h2>{profile.name || "Your Name"}</h2>
            <p className="profile-meta">{"\uD83D\uDCE7"} {profile.email || "your@email.com"}</p>
            <p className="profile-meta">{"\uD83D\uDCF1"} {profile.phone || "+00 0000000000"}</p>
            <button className="edit-btn" type="button" onClick={() => setEditing(true)}>
              Edit Profile
            </button>
            <button className="danger-btn" type="button" onClick={eraseLocalData}>
              Erase Local Data
            </button>
            {analytics && (
              <div className="profile-meta">
                <strong>User Testing Data ({analytics.sinceDays}d):</strong> {analytics.totalEvents} events
              </div>
            )}
          </>
        ) : (
          <div className="profile-form">
            <div className="profile-field">
              <label>Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter your name"
              />
            </div>
            <div className="profile-field">
              <label>Email</label>
              <input
                type="email"
                value={form.email}
                readOnly
                placeholder="Enter your email"
              />
            </div>
            <div className="profile-field">
              <label>Phone</label>
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Enter your phone"
              />
            </div>
            <div className="profile-field">
              <label>Avatar</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
              {avatarError && <span className="profile-meta">{avatarError}</span>}
            </div>
            <div className="profile-actions">
              <button className="edit-btn" type="button" onClick={saveProfile}>
                Save
              </button>
              <button
                className="ghost-btn"
                type="button"
                onClick={() => {
                  setForm(profile);
                  setEditing(false);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


