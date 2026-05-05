import { useEffect, useState } from "react";
import axios from "../api/axios";
import "../styles/support.css";

export default function Support() {
  const [status, setStatus] = useState({ api: "checking", db: "checking" });
  const [contact, setContact] = useState({ title: "", message: "" });
  const [bug, setBug] = useState({ title: "", message: "" });
  const [feature, setFeature] = useState({ title: "", message: "" });
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadStatus = async () => {
      try {
        const res = await axios.get("/api/support/status");
        setStatus({ api: res.data?.api || "ok", db: res.data?.db || "unknown" });
      } catch {
        setStatus({ api: "error", db: "unknown" });
      }
    };
    loadStatus();
  }, []);

  const submitForm = async (type, payload, setPayload) => {
    setError("");
    setNotice("");
    if (!payload.message.trim()) {
      setError("Please write a message.");
      return;
    }
    setSending(true);
    try {
      await axios.post("/api/support/submit", {
        type,
        title: payload.title,
        message: payload.message,
        meta: { page: window.location.pathname },
      });
      setNotice("Thanks! Your request was submitted.");
      setPayload({ title: "", message: "" });
    } catch (err) {
      setError(err.response?.data?.error || "Failed to submit request.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="support">
      <div className="support-hero">
        <h2>Support</h2>
        <p>Find answers fast, or send us a request and we’ll help you out.</p>
      </div>

      <div className="support-panel">
        {error && <p className="support-error">{error}</p>}
        {notice && <p className="support-note">{notice}</p>}

        <div className="support-grid">
          <div className="support-card">
            <h3>System Status</h3>
            <p className="support-meta">Live status of core services.</p>
            <div className="status-row">
              <span>API</span>
              <span className={`status-pill ${status.api}`}>{status.api}</span>
            </div>
            <div className="status-row">
              <span>Database</span>
              <span className={`status-pill ${status.db}`}>{status.db}</span>
            </div>
          </div>

          <div className="support-card">
            <h3>Quick Guides</h3>
            <p className="support-meta">Start here if you’re new.</p>
            <ul className="support-list">
              <li>How to use Mock Tests and submit solutions</li>
              <li>How streaks and daily challenges work</li>
              <li>Using Courses and lesson unlocks</li>
              <li>Tracking progress on the Dashboard</li>
            </ul>
          </div>

          <div className="support-card">
            <h3>FAQ</h3>
            <p className="support-meta">Common issues and fixes.</p>
            <ul className="support-list">
              <li>Login fails: re-check email/password and try again.</li>
              <li>Streak reset: login on consecutive days (UTC).</li>
              <li>Submissions missing: re-open the problem and submit again.</li>
              <li>Leaderboard not updating: refresh after 1–2 minutes.</li>
            </ul>
          </div>

          <div className="support-card">
            <h3>Contact Support</h3>
            <p className="support-meta">Get help with your account or app issues.</p>
            <input
              value={contact.title}
              onChange={(e) => setContact({ ...contact, title: e.target.value })}
              placeholder="Subject"
            />
            <textarea
              value={contact.message}
              onChange={(e) => setContact({ ...contact, message: e.target.value })}
              placeholder="Describe your issue"
            />
            <button
              type="button"
              onClick={() => submitForm("contact", contact, setContact)}
              disabled={sending}
            >
              {sending ? "Sending..." : "Send Request"}
            </button>
          </div>

          <div className="support-card">
            <h3>Report a Bug</h3>
            <p className="support-meta">Include steps to reproduce.</p>
            <input
              value={bug.title}
              onChange={(e) => setBug({ ...bug, title: e.target.value })}
              placeholder="Bug title"
            />
            <textarea
              value={bug.message}
              onChange={(e) => setBug({ ...bug, message: e.target.value })}
              placeholder="What happened? Steps to reproduce."
            />
            <button
              type="button"
              onClick={() => submitForm("bug", bug, setBug)}
              disabled={sending}
            >
              {sending ? "Sending..." : "Submit Bug"}
            </button>
          </div>

          <div className="support-card">
            <h3>Feature Request</h3>
            <p className="support-meta">Suggest improvements for SkillSprint.</p>
            <input
              value={feature.title}
              onChange={(e) => setFeature({ ...feature, title: e.target.value })}
              placeholder="Feature title"
            />
            <textarea
              value={feature.message}
              onChange={(e) => setFeature({ ...feature, message: e.target.value })}
              placeholder="Describe the feature you want"
            />
            <button
              type="button"
              onClick={() => submitForm("feature", feature, setFeature)}
              disabled={sending}
            >
              {sending ? "Sending..." : "Submit Feature"}
            </button>
          </div>

          <div className="support-card">
            <h3>Live Chat</h3>
            <p className="support-meta">Email response within 24 hours.</p>
            <div className="support-empty">
              Live chat is coming soon. Meanwhile, use the forms to reach us.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

