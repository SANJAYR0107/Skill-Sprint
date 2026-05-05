import axios from "../api/axios";

const SESSION_KEY = "skillsprint:session_id";

const ensureSessionId = () => {
  const existing = localStorage.getItem(SESSION_KEY);
  if (existing) return existing;
  const created = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  localStorage.setItem(SESSION_KEY, created);
  return created;
};

export const trackEvent = async (eventName, payload = {}) => {
  try {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (!user?.id) return;
    await axios.post("/api/analytics/events", {
      eventName,
      sessionId: ensureSessionId(),
      page: window.location.pathname,
      payload,
    });
  } catch {
    // Best-effort telemetry.
  }
};
