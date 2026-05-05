import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";
import mockProblems from "../data/leetcodeProblems.meta";
import "../styles/solvedproblems.css";

export default function SolvedProblems() {
  const [solvedSlugs, setSolvedSlugs] = useState([]);
  const [attemptMap, setAttemptMap] = useState({});
  const [error, setError] = useState("");
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState("");
  const [rebuilding, setRebuilding] = useState(false);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [submissionModal, setSubmissionModal] = useState(null);
  const [submissionLoading, setSubmissionLoading] = useState(false);
  const pageSize = 12;

  useEffect(() => {
    const fetchSolved = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user?.id) return;
        setLoading(true);
        const res = await axios.get(`/api/stats/solved/${user.id}?page=1&limit=${pageSize}`);
        const progress = await axios.get(`/api/stats/progress/${user.id}`);
        const attemptMapNext = {};
        (progress.data?.attemptsByProblem || []).forEach((item) => {
          attemptMapNext[item.slug] = item.count || 0;
        });
        setAttemptMap(attemptMapNext);
        const serverSolved = res.data?.solvedProblems || [];
        const total = res.data?.total ?? 0;
        setSolvedSlugs(serverSolved);
        setHasMore(serverSolved.length < total);
        setPage(1);
      } catch (err) {
        setError(err.response?.data?.error || "Failed to load solved problems");
      } finally {
        setLoading(false);
      }
    };
    fetchSolved();
  }, []);

  const handleSync = async () => {
    setError("");
    setSyncMessage("");
    setSyncing(true);
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user?.id) {
        setError("Please login again to sync solved problems.");
        return;
      }
      const res = await axios.post(`/api/stats/solved/${user.id}/sync`, {
        solvedProblems: [],
      });
      setSolvedSlugs(res.data?.solvedProblems || []);
      setSyncMessage("Solved problems synced.");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to sync solved problems");
    } finally {
      setSyncing(false);
    }
  };

  const handleRebuild = async () => {
    setError("");
    setSyncMessage("");
    setRebuilding(true);
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user?.id) {
        setError("Please login again to rebuild solved problems.");
        return;
      }
      const res = await axios.post(`/api/stats/solved/${user.id}/rebuild`);
      setSolvedSlugs(res.data?.solvedProblems || []);
      setSyncMessage("Rebuilt from submissions.");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to rebuild solved problems");
    } finally {
      setRebuilding(false);
    }
  };

  const solved = useMemo(() => {
    const map = new Set(solvedSlugs);
    return mockProblems.filter((p) => map.has(p.slug));
  }, [solvedSlugs]);

  const loadMore = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user?.id) return;
      const nextPage = page + 1;
      const res = await axios.get(`/api/stats/solved/${user.id}?page=${nextPage}&limit=${pageSize}`);
      const serverSolved = res.data?.solvedProblems || [];
      const total = res.data?.total ?? 0;
      setSolvedSlugs((prev) => {
        const next = [...prev, ...serverSolved];
        setHasMore(next.length < total);
        return next;
      });
      setPage(nextPage);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load solved problems");
    } finally {
      setLoading(false);
    }
  };

  const openSubmission = async (slug) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user?.id) return;
      setSubmissionLoading(true);
      const res = await axios.get(
        `/api/submissions/${user.id}?type=submit&slug=${slug}&limit=1`
      );
      const item = res.data?.submissions?.[0] || null;
      setSubmissionModal(item);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load submission");
    } finally {
      setSubmissionLoading(false);
    }
  };

  return (
    <div className="solved">
      <div className="solved-hero">
        <h2>Finished Problems</h2>
        <p>Here are the problems you successfully submitted.</p>
      </div>

      {error && <p className="planner-error">{error}</p>}
      {syncMessage && <p className="planner-note">{syncMessage}</p>}

      <div className="solved-actions">
        <button type="button" onClick={handleSync} disabled={syncing}>
          {syncing ? "Syncing..." : "Sync Solved Problems"}
        </button>
        <button type="button" onClick={handleRebuild} disabled={rebuilding}>
          {rebuilding ? "Rebuilding..." : "Rebuild From Submissions"}
        </button>
      </div>

      <div className="solved-list">
        {solved.length === 0 && !loading && (
          <div className="empty">No solved problems yet.</div>
        )}
        {solved.map((problem) => (
          <div
            key={problem.slug}
            className={`solved-card difficulty-${problem.difficulty.toLowerCase()}`}
          >
            <div className="solved-meta">
              <span>{problem.difficulty}</span>
              <span>{problem.topics.join(", ")}</span>
            </div>
            <Link to={`/mock-tests/${problem.slug}`} className="solved-link">
              <h4>{problem.title}</h4>
            </Link>
            <span className="attempt-count">Attempts: {attemptMap[problem.slug] || 0}</span>
            <p className="problem-slug">{problem.slug}</p>
            <button
              type="button"
              className="solved-btn"
              onClick={() => openSubmission(problem.slug)}
            >
              View Last Submission
            </button>
          </div>
        ))}
      </div>

      {hasMore && (
        <div className="solved-actions">
          <button type="button" onClick={loadMore} disabled={loading}>
            {loading ? "Loading..." : "Load More"}
          </button>
        </div>
      )}

      {submissionModal && (
        <div className="solved-modal" onClick={() => setSubmissionModal(null)}>
          <div className="solved-modal-card" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setSubmissionModal(null)}>
              Close
            </button>
            <h3>Last Submission</h3>
            <p className="modal-muted">
              {submissionModal.problemTitle} â€¢ {submissionModal.language} â€¢{" "}
              {new Date(submissionModal.createdAt).toLocaleString()}
            </p>
            {submissionLoading && <p className="planner-note">Loading...</p>}
            <pre className="submission-code">{submissionModal.source || "No code saved."}</pre>
          </div>
        </div>
      )}
    </div>
  );
}





