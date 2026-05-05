import { useEffect, useMemo, useState } from "react";
import axios from "../api/axios";
import "../styles/admin.css";

export default function AdminDiagnostics() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [runnerHealth, setRunnerHealth] = useState(null);
  const [judgeQueue, setJudgeQueue] = useState(null);
  const [runnerLoading, setRunnerLoading] = useState(false);
  const [autoRunnerCheck, setAutoRunnerCheck] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const isAdmin = useMemo(() => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      return user?.role === "admin";
    } catch {
      return false;
    }
  }, []);

  const search = async () => {
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const res = await axios.get(`/api/admin/users?query=${encodeURIComponent(query)}`);
      setResults(res.data?.users || []);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to search users");
    } finally {
      setLoading(false);
    }
  };

  const loadUser = async (userId) => {
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const res = await axios.get(`/api/admin/users/${userId}`);
      setSelected(res.data?.user || null);
      setSubmissions(res.data?.submissions || []);
      const audit = await axios.get(`/api/admin/audit?userId=${userId}`);
      setLogs(audit.data?.logs || []);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load user");
    } finally {
      setLoading(false);
    }
  };

  const rebuildSolved = async () => {
    if (!selected?.id) return;
    if (!window.confirm("Rebuild solved problems for this user?")) return;
    setError("");
    setMessage("");
    setLoading(true);
    try {
      await axios.post(`/api/admin/users/${selected.id}/rebuild-solved`);
      setMessage("Solved problems rebuilt.");
      await loadUser(selected.id);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to rebuild solved problems");
    } finally {
      setLoading(false);
    }
  };

  const resetProgress = async () => {
    if (!selected?.id) return;
    if (!window.confirm("Reset all progress for this user? This cannot be undone.")) return;
    setError("");
    setMessage("");
    setLoading(true);
    try {
      await axios.post(`/api/admin/users/${selected.id}/reset-progress`);
      setMessage("Progress reset.");
      await loadUser(selected.id);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to reset progress");
    } finally {
      setLoading(false);
    }
  };

  const loadRunnerHealth = async () => {
    setRunnerLoading(true);
    setError("");
    try {
      const [healthRes, queueRes] = await Promise.all([
        axios.get("/api/admin/runner-health"),
        axios.get("/api/admin/judge-queue"),
      ]);
      setRunnerHealth(healthRes.data || null);
      setJudgeQueue(queueRes.data?.queue || null);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load runner health");
    } finally {
      setRunnerLoading(false);
    }
  };

  useEffect(() => {
    if (!isAdmin || !autoRunnerCheck) return;
    loadRunnerHealth();
  }, [isAdmin, autoRunnerCheck]);

  if (!isAdmin) {
    return (
      <div className="admin">
        <div className="admin-hero">
          <h2>Admin Diagnostics</h2>
          <p>Access denied.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin">
      <div className="admin-hero">
        <h2>Admin Diagnostics</h2>
        <p>Search users, repair progress data, and verify sandbox health.</p>
      </div>

      <div className="admin-card">
        <div className="admin-card-head">
          <h3>Sandbox Health</h3>
          <div className="admin-health-actions">
            <label className="admin-check-toggle">
              <input
                type="checkbox"
                checked={autoRunnerCheck}
                onChange={(e) => setAutoRunnerCheck(e.target.checked)}
              />
              Auto-check on load
            </label>
            <button type="button" onClick={loadRunnerHealth} disabled={runnerLoading}>
              {runnerLoading ? "Checking..." : "Check Runner"}
            </button>
          </div>
        </div>
        {!runnerHealth && (
          <p className="admin-muted">
            Click <strong>Check Runner</strong> to validate sandbox availability.
          </p>
        )}
        {runnerHealth && (
          <div className="admin-details">
            <p>
              <strong>Status:</strong>{" "}
              <span className={runnerHealth.ok ? "admin-ok" : "admin-bad"}>
                {runnerHealth.ok ? "Healthy" : "Unhealthy"}
              </span>
            </p>
            <p><strong>Mode:</strong> {runnerHealth.mode}</p>
            <p><strong>Mode Valid:</strong> {String(runnerHealth.modeInfo?.valid)}</p>
            <p><strong>Judge Configured:</strong> {String(runnerHealth.judge?.configured)}</p>
            <p><strong>Judge Reachable:</strong> {String(runnerHealth.judge?.reachable)}</p>
            <p><strong>Judge Status:</strong> {runnerHealth.judge?.status ?? "n/a"}</p>
            <p><strong>Judge Latency:</strong> {runnerHealth.judge?.latencyMs ?? "n/a"} ms</p>
            <p>
              <strong>Judge URL:</strong>{" "}
              {runnerHealth.judge?.publicUrl || "hidden (local/private)"}
            </p>
            {runnerHealth.modeInfo?.error && (
              <p className="admin-error"><strong>Mode Error:</strong> {runnerHealth.modeInfo.error}</p>
            )}
            {runnerHealth.judge?.error && (
              <p className="admin-error"><strong>Judge Error:</strong> {runnerHealth.judge.error}</p>
            )}
            {judgeQueue && (
              <>
                <p><strong>Queue Active Workers:</strong> {judgeQueue.activeWorkers}</p>
                <p><strong>Queue Waiting Jobs:</strong> {judgeQueue.queued}</p>
                <p><strong>Queue Concurrency:</strong> {judgeQueue.maxConcurrency}</p>
              </>
            )}
          </div>
        )}
      </div>

      <div className="admin-search">
        <input
          placeholder="Search by name or email"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="button" onClick={search} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && <p className="admin-error">{error}</p>}
      {message && <p className="admin-note">{message}</p>}

      <div className="admin-grid">
        <div className="admin-card">
          <h3>Results</h3>
          {results.length === 0 && <p className="admin-muted">No users found.</p>}
          {results.map((user) => (
            <button
              type="button"
              key={user._id}
              className="admin-user"
              onClick={() => loadUser(user._id)}
            >
              <span>{user.name}</span>
              <span>{user.email}</span>
            </button>
          ))}
        </div>

        <div className="admin-card">
          <h3>User Details</h3>
          {!selected && <p className="admin-muted">Select a user to view details.</p>}
          {selected && (
            <div className="admin-details">
              <p><strong>Name:</strong> {selected.name}</p>
              <p><strong>Email:</strong> {selected.email}</p>
              <p><strong>Role:</strong> {selected.role}</p>
              <p><strong>Premium:</strong> {selected.premium ? "Yes" : "No"}</p>
              <p><strong>XP:</strong> {selected.xp}</p>
              <p><strong>Streak:</strong> {selected.streak}</p>
              <p><strong>Solved:</strong> {selected.problemsSolved}</p>
              <p><strong>Attempted:</strong> {selected.problemsAttempted}</p>
              <p><strong>Solved Slugs:</strong> {selected.solvedProblemsCount}</p>
              <p><strong>Attempts Map:</strong> {selected.attemptsByProblemCount}</p>
              <p><strong>Refresh Tokens:</strong> {selected.refreshTokensCount}</p>
              <div className="admin-actions">
                <button type="button" onClick={rebuildSolved} disabled={loading}>
                  Rebuild Solved
                </button>
                <button type="button" className="danger" onClick={resetProgress} disabled={loading}>
                  Reset Progress
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="admin-card">
          <h3>Recent Submissions</h3>
          {submissions.length === 0 && <p className="admin-muted">No submissions found.</p>}
          {submissions.map((item) => (
            <div className="admin-submission" key={item._id}>
              <span>{item.problemTitle}</span>
              <span>{item.type?.toUpperCase()} | {item.status}</span>
              <span>{new Date(item.createdAt).toLocaleString()}</span>
            </div>
          ))}
        </div>

        <div className="admin-card">
          <h3>Audit Log</h3>
          {logs.length === 0 && <p className="admin-muted">No audit events yet.</p>}
          {logs.map((item) => (
            <div className="admin-submission" key={item._id}>
              <span>{item.action}</span>
              <span>{new Date(item.createdAt).toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
