import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";
import "../styles/submissions.css";

const formatTime = (iso) => {
  if (!iso) return "";
  const date = new Date(iso);
  return date.toLocaleString();
};

export default function SubmissionHistory() {
  const [submissions, setSubmissions] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [status, setStatus] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const pageSize = 10;

  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  }, []);

  const loadPage = useCallback(async (pageToLoad, reset = false) => {
    if (!user?.id) return;
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      params.set("type", "submit");
      params.set("page", String(pageToLoad));
      params.set("limit", String(pageSize));
      if (status !== "all") params.set("status", status);
      if (difficulty !== "all") params.set("difficulty", difficulty);
      if (fromDate) params.set("from", fromDate);
      if (toDate) params.set("to", toDate);

      const res = await axios.get(`/api/submissions/${user.id}?${params.toString()}`);
      const list = (res.data?.submissions || []).filter((item) => item.type === "submit");
      const total = res.data?.total ?? 0;
      setSubmissions((prev) => {
        const next = reset ? list : [...prev, ...list];
        setHasMore(next.length < total);
        return next;
      });
      setPage(pageToLoad);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load submissions");
    } finally {
      setLoading(false);
    }
  }, [user?.id, pageSize, status, difficulty, fromDate, toDate]);

  useEffect(() => {
    if (!user?.id) return;
    loadPage(1, true);
  }, [user?.id, loadPage]);

  return (
    <div className="submissions">
      <div className="submissions-hero">
        <h2>Submission History</h2>
        <p>Track your recent submissions.</p>
      </div>

      {error && <p className="planner-error">{error}</p>}

      <div className="submissions-filters">
        <label>
          <span>Status</span>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All</option>
            <option value="passed">Passed</option>
            <option value="failed">Failed</option>
            <option value="error">Error</option>
            <option value="queued">Queued</option>
            <option value="running">Running</option>
          </select>
        </label>
        <label>
          <span>Difficulty</span>
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
            <option value="all">All</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </label>
        <label>
          <span>From</span>
          <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
        </label>
        <label>
          <span>To</span>
          <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
        </label>
        <button
          type="button"
          className="reset-filters-btn"
          onClick={() => {
            setStatus("all");
            setDifficulty("all");
            setFromDate("");
            setToDate("");
          }}
        >
          Reset Filters
        </button>
      </div>

      <div className="submissions-list">
        {submissions.length === 0 && !loading && (
          <div className="empty">No submissions yet.</div>
        )}
        {submissions.map((item) => (
          <div className="submission-card" key={item._id}>
            <div className="submission-head">
              <div>
                <Link to={`/mock-tests/${item.problemSlug}`}>
                  {item.problemTitle}
                </Link>
                <div className="submission-meta">
                  {item.language.toUpperCase()} | {item.type.toUpperCase()}
                </div>
              </div>
              <span className={`status ${item.status}`}>{item.status}</span>
            </div>
            <div className="submission-body">
              <span>
                {item.passedCount}/{item.totalCount} tests
              </span>
              <span>{formatTime(item.createdAt)}</span>
            </div>
            {item.error && <div className="submission-error">{item.error}</div>}
          </div>
        ))}
      </div>

      {hasMore && (
        <div className="submissions-actions">
          <button type="button" onClick={() => loadPage(page + 1)} disabled={loading}>
            {loading ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </div>
  );
}


