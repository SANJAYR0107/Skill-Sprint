import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "../api/axios";
import "../styles/placementmode.css";

const JOB_STATUS = ["wishlist", "applied", "interview", "offer", "rejected"];

export default function PlacementMode() {
  const [loading, setLoading] = useState(true);
  const [, _setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [placement, setPlacement] = useState({
    enabled: false,
    targetRole: "",
    targetCompany: "",
    targetDate: "",
    focusAreasText: "",
    readinessScore: 0,
    readinessLabel: "Not Ready",
    dailyFocus: { date: "", tasks: [] },
    jobApplications: [],
  });
  const [jobDraft, setJobDraft] = useState({
    company: "",
    role: "",
    status: "applied",
    link: "",
    notes: "",
  });

  const normalizeDateForApi = (value) => {
    const text = String(value || "").trim();
    if (!text) return null;
    // Already ISO yyyy-mm-dd
    if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
    // Convert dd-mm-yyyy to yyyy-mm-dd
    const dmy = text.match(/^(\d{2})-(\d{2})-(\d{4})$/);
    if (dmy) {
      return `${dmy[3]}-${dmy[2]}-${dmy[1]}`;
    }
    return text;
  };

  const hydratePlacement = (data = {}) => {
    setPlacement({
      enabled: Boolean(data.enabled),
      targetRole: data.targetRole || "",
      targetCompany: data.targetCompany || "",
      targetDate: data.targetDate ? new Date(data.targetDate).toISOString().slice(0, 10) : "",
      focusAreasText: Array.isArray(data.focusAreas) ? data.focusAreas.join(", ") : "",
      readinessScore: Number(data.readinessScore) || 0,
      readinessLabel: data.readinessLabel || "Not Ready",
      dailyFocus: {
        date: data.dailyFocus?.date || "",
        tasks: Array.isArray(data.dailyFocus?.tasks) ? data.dailyFocus.tasks : [],
      },
      jobApplications: Array.isArray(data.jobApplications) ? data.jobApplications : [],
    });
  };

  const loadPlacement = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get("/api/users/placement-mode");
      hydratePlacement(res.data?.placementMode || {});
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load placement mode.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPlacement();
  }, [loadPlacement]);

  const focusAreas = useMemo(
    () =>
      Array.from(
        new Set(
          placement.focusAreasText
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean)
        )
      ),
    [placement.focusAreasText]
  );

  const readinessGuide = useMemo(() => {
    const score = Number(placement.readinessScore) || 0;
    if (score >= 85) {
      return {
        level: "Interview Ready",
        hint: "Keep momentum with mock interviews and real applications.",
      };
    }
    if (score >= 70) {
      return {
        level: "Strong",
        hint: "You are close. Focus on weak areas and timed practice.",
      };
    }
    if (score >= 55) {
      return {
        level: "Building",
        hint: "Good base. Increase consistency and problem volume this week.",
      };
    }
    return {
      level: "Needs Focus",
      hint: "Start with daily tasks below. Small daily progress will raise this score.",
    };
  }, [placement.readinessScore]);

  const _saveProfile = async () => {
    _setSaving(true);
    setError("");
    setMessage("");
    try {
      const res = await axios.put("/api/users/placement-mode", {
        enabled: placement.enabled,
        targetRole: placement.targetRole,
        targetCompany: placement.targetCompany,
        targetDate: normalizeDateForApi(placement.targetDate),
        focusAreas,
      });
      const data = res.data?.placementMode || {};
      setPlacement((prev) => ({
        ...prev,
        readinessScore: Number(data.readinessScore) || prev.readinessScore,
        readinessLabel: data.readinessLabel || prev.readinessLabel,
        jobApplications: Array.isArray(data.jobApplications) ? data.jobApplications : prev.jobApplications,
      }));
      setMessage("Placement mode updated.");
    } catch (err) {
      const apiError = err.response?.data?.error || "Failed to save placement settings.";
      setError(`Save failed: ${apiError}`);
    } finally {
      _setSaving(false);
    }
  };

  const _regenerateDailyFocus = async () => {
    setError("");
    setMessage("");
    try {
      const res = await axios.post("/api/users/placement-mode/daily-focus/regenerate");
      const dailyFocus = res.data?.dailyFocus || { date: "", tasks: [] };
      setPlacement((prev) => ({
        ...prev,
        dailyFocus: {
          date: dailyFocus.date || "",
          tasks: Array.isArray(dailyFocus.tasks) ? dailyFocus.tasks : [],
        },
      }));
      setMessage("Today's plan refreshed.");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to regenerate today's plan.");
    }
  };

  const _toggleTask = async (index, done) => {
    setError("");
    try {
      const res = await axios.patch(`/api/users/placement-mode/daily-focus/${index}`, { done });
      const dailyFocus = res.data?.dailyFocus || { date: "", tasks: [] };
      setPlacement((prev) => ({
        ...prev,
        dailyFocus: {
          date: dailyFocus.date || "",
          tasks: Array.isArray(dailyFocus.tasks) ? dailyFocus.tasks : [],
        },
      }));
    } catch (err) {
      setError(err.response?.data?.error || "Failed to update task.");
    }
  };

  const _addJob = async () => {
    setError("");
    setMessage("");
    try {
      const res = await axios.post("/api/users/placement-mode/jobs", jobDraft);
      setPlacement((prev) => ({
        ...prev,
        jobApplications: Array.isArray(res.data?.jobApplications)
          ? res.data.jobApplications
          : prev.jobApplications,
      }));
      setJobDraft({ company: "", role: "", status: "applied", link: "", notes: "" });
      setMessage("Job application added.");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to add job application.");
    }
  };

  const _updateJob = async (jobId, payload) => {
    setError("");
    try {
      const res = await axios.patch(`/api/users/placement-mode/jobs/${jobId}`, payload);
      setPlacement((prev) => ({
        ...prev,
        jobApplications: Array.isArray(res.data?.jobApplications)
          ? res.data.jobApplications
          : prev.jobApplications,
      }));
    } catch (err) {
      setError(err.response?.data?.error || "Failed to update job application.");
    }
  };

  const _removeJob = async (jobId) => {
    setError("");
    try {
      const res = await axios.delete(`/api/users/placement-mode/jobs/${jobId}`);
      setPlacement((prev) => ({
        ...prev,
        jobApplications: Array.isArray(res.data?.jobApplications)
          ? res.data.jobApplications
          : prev.jobApplications,
      }));
    } catch (err) {
      setError(err.response?.data?.error || "Failed to remove job application.");
    }
  };

  const _resetPlacementMode = async () => {
    const confirmed = window.confirm(
      "Reset Placement Mode? This will clear target settings, daily focus, and job applications."
    );
    if (!confirmed) return;
    setError("");
    setMessage("");
    try {
      const res = await axios.post("/api/users/placement-mode/reset");
      hydratePlacement(res.data?.placementMode || {});
      setMessage("Placement mode has been reset.");
    } catch (err) {
      const apiError = err.response?.data?.error || "Failed to reset placement mode.";
      setError(`Reset failed: ${apiError}`);
    }
  };

  if (loading) {
    return (
      <div className="placement-page">
        <p>Loading placement mode...</p>
      </div>
    );
  }

  return (
    <div className="placement-page">
      {error && <p className="placement-error">{error}</p>}
      {message && <p className="placement-message">{message}</p>}

      <section className="placement-card placement-summary">
        <div className="placement-summary-main">
          <h3>Interview Readiness</h3>
          <p className="placement-score">{placement.readinessScore}/100</p>
          <p className="placement-meta">
            Level: <strong>{readinessGuide.level}</strong>
          </p>
          <div className="placement-meter" aria-hidden="true">
            <div
              className="placement-meter-fill"
              style={{ width: `${Math.max(0, Math.min(100, placement.readinessScore || 0))}%` }}
            />
          </div>
          <p className="placement-meta">{readinessGuide.hint}</p>
          <p className="placement-meta">
            Score bands: 0-54 Needs Focus, 55-69 Building, 70-84 Strong, 85-100 Interview Ready
          </p>
        </div>
        <button type="button" className="placement-btn" onClick={loadPlacement}>
          Recalculate Score
        </button>
      </section>
    </div>
  );
}


