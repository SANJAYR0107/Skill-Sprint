import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";
import mockProblems from "../data/leetcodeProblems.meta";
import "../styles/submissions.css";

const formatTime = (iso) => {
  if (!iso) return "";
  const date = new Date(iso);
  return date.toLocaleString();
};

export default function MistakesReview() {
  const [submissions, setSubmissions] = useState([]);
  const [error, setError] = useState("");
  const [analysisById, setAnalysisById] = useState({});
  const [loadingId, setLoadingId] = useState("");
  const [savingId, setSavingId] = useState("");
  const [historyById, setHistoryById] = useState({});
  const [selectedHistoryIndexById, setSelectedHistoryIndexById] = useState({});
  const [compareOpenById, setCompareOpenById] = useState({});

  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    const load = async () => {
      if (!user?.id) return;
      try {
        const res = await axios.get(`/api/submissions/${user.id}?type=submit&status=failed&limit=50`);
        setSubmissions(res.data?.submissions || []);
      } catch (err) {
        setError(err.response?.data?.error || "Failed to load failed submissions");
      }
    };
    load();
  }, [user?.id]);

  const problemMap = useMemo(() => {
    const map = new Map();
    (mockProblems || []).forEach((item) => {
      if (item?.slug) map.set(item.slug, item);
    });
    return map;
  }, []);

  const buildExpectedSummary = (problem) => {
    if (!problem) return "Use an approach that satisfies constraints and handles edge cases.";
    const topics = Array.isArray(problem.topics) ? problem.topics : [];
    if (topics.includes("dp")) {
      return "Define DP state and transitions, then optimize space if possible.";
    }
    if (topics.includes("graphs") || topics.includes("bfs") || topics.includes("dfs")) {
      return "Model as graph traversal with BFS/DFS and track visited states.";
    }
    if (topics.includes("greedy")) {
      return "Choose locally optimal decisions with proof/intuition for global correctness.";
    }
    if (topics.includes("hash")) {
      return "Use hash map/set for O(1) lookups to reduce brute-force complexity.";
    }
    return "Use a correct and constraint-aware algorithm with clean edge-case handling.";
  };

  const analyzeMistake = async (submission, strict = false) => {
    if (!submission?._id) return;
    setLoadingId(submission._id);
    setError("");
    try {
      const problem = problemMap.get(submission.problemSlug) || null;
      const failedResult = Array.isArray(submission.results)
        ? submission.results.find((item) => !item?.passed) || submission.results[0]
        : null;

      const payload = {
        problemTitle: submission.problemTitle || problem?.title || "Unknown Problem",
        problemDescription: problem?.statement || "No summary available.",
        expectedSolutionSummary: buildExpectedSummary(problem),
        programmingLanguage: submission.language || "unknown",
        userCode: submission.source || "",
        judgeStatus: submission.status || "failed",
        failedInput: failedResult?.input || "",
        expectedOutput: failedResult?.expected || "",
        userOutput: failedResult?.output || "",
        judgeMessage: failedResult?.error || submission.error || "",
        strict,
      };

      const res = await axios.post("/api/ai/mistake-coach", payload);
      setAnalysisById((prev) => ({ ...prev, [submission._id]: res.data || null }));
    } catch (err) {
      setError(err.response?.data?.error || "Failed to analyze mistake");
    } finally {
      setLoadingId("");
    }
  };

  const loadHistory = async (submissionId) => {
    if (!submissionId) return;
    try {
      const res = await axios.get(`/api/submissions/${submissionId}/analysis?limit=10`);
      const list = Array.isArray(res.data?.analyses) ? res.data.analyses : [];
      setHistoryById((prev) => ({
        ...prev,
        [submissionId]: list,
      }));
      setSelectedHistoryIndexById((prev) => ({
        ...prev,
        [submissionId]: list.length > 0 ? 0 : -1,
      }));
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load analysis history");
    }
  };

  const saveCurrentAnalysis = async (submission) => {
    if (!submission?._id) return;
    const analysis = analysisById[submission._id];
    if (!analysis) {
      setError("Run Analyze Mistake first.");
      return;
    }
    setSavingId(submission._id);
    try {
      const res = await axios.post(`/api/submissions/${submission._id}/analysis`, {
        analysis,
        mode: "normal",
      });
      const list = Array.isArray(res.data?.analyses) ? res.data.analyses : [];
      setHistoryById((prev) => ({
        ...prev,
        [submission._id]: list,
      }));
      setSelectedHistoryIndexById((prev) => ({
        ...prev,
        [submission._id]: list.length > 0 ? 0 : -1,
      }));
    } catch (err) {
      setError(err.response?.data?.error || "Failed to save analysis history");
    } finally {
      setSavingId("");
    }
  };

  const getSelectedSavedAnalysis = (submissionId) => {
    const list = Array.isArray(historyById[submissionId]) ? historyById[submissionId] : [];
    const index = Number(selectedHistoryIndexById[submissionId]);
    if (!Number.isInteger(index) || index < 0 || index >= list.length) return null;
    return list[index];
  };

  const loadSavedAnalysisIntoCurrent = (submissionId) => {
    const selected = getSelectedSavedAnalysis(submissionId);
    if (!selected) {
      setError("Select a saved analysis first.");
      return;
    }
    setAnalysisById((prev) => ({ ...prev, [submissionId]: selected }));
  };

  return (
    <div className="submissions">
      <div className="submissions-hero">
        <h2>Mistakes Review</h2>
        <p>Review failed submissions and try again.</p>
      </div>

      {error && <p className="planner-error">{error}</p>}

      <div className="submissions-list">
        {submissions.length === 0 && (
          <div className="empty">No failed submissions yet.</div>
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
            <div className="submission-actions-inline">
              <button
                type="button"
                className="submissions-analyze-btn"
                onClick={() => analyzeMistake(item, false)}
                disabled={loadingId === item._id}
              >
                {loadingId === item._id ? "Analyzing..." : "Analyze Mistake"}
              </button>
              <button
                type="button"
                className="submissions-analyze-btn ghost"
                onClick={() => analyzeMistake(item, true)}
                disabled={loadingId === item._id}
              >
                Retry Strict
              </button>
              <button
                type="button"
                className="submissions-analyze-btn ghost"
                onClick={() => saveCurrentAnalysis(item)}
                disabled={savingId === item._id || !analysisById[item._id]}
              >
                {savingId === item._id ? "Saving..." : "Save Analysis"}
              </button>
              <button
                type="button"
                className="submissions-analyze-btn ghost"
                onClick={() => loadHistory(item._id)}
              >
                View History
              </button>
            </div>

            {analysisById[item._id] && (
              <div className="mistake-analysis">
                <div className="mistake-row">
                  <strong>Mistake Type:</strong> {analysisById[item._id].mistakeType}
                </div>
                <div className="mistake-row">
                  <strong>Root Cause:</strong> {analysisById[item._id].rootCause}
                </div>
                <div className="mistake-row">
                  <strong>Corrected Approach</strong>
                  <ul>
                    {(analysisById[item._id].correctedApproach || []).map((step, index) => (
                      <li key={`${item._id}-approach-${index}`}>{step}</li>
                    ))}
                  </ul>
                </div>
                <div className="mistake-row">
                  <strong>Similar Practice</strong>
                  <ul>
                    {(analysisById[item._id].similarPracticeQuestions || []).map((q, index) => (
                      <li key={`${item._id}-practice-${index}`}>{q}</li>
                    ))}
                  </ul>
                </div>
                <div className="mistake-row">
                  <strong>Avoid Checklist</strong>
                  <ul>
                    {(analysisById[item._id].avoidChecklist || []).map((point, index) => (
                      <li key={`${item._id}-check-${index}`}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {Array.isArray(historyById[item._id]) && historyById[item._id].length > 0 && (
              <div className="mistake-analysis-history">
                <h4>Saved Analysis History</h4>
                <div className="analysis-history-controls">
                  <select
                    value={
                      Number.isInteger(selectedHistoryIndexById[item._id])
                        ? selectedHistoryIndexById[item._id]
                        : 0
                    }
                    onChange={(e) =>
                      setSelectedHistoryIndexById((prev) => ({
                        ...prev,
                        [item._id]: Number(e.target.value),
                      }))
                    }
                  >
                    {(historyById[item._id] || []).map((entry, index) => (
                      <option key={`${item._id}-saved-option-${index}`} value={index}>
                        {entry.createdAt
                          ? new Date(entry.createdAt).toLocaleString()
                          : `Saved #${index + 1}`}{" "}
                        | {entry.mistakeType || "unknown"}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="submissions-analyze-btn ghost"
                    onClick={() => loadSavedAnalysisIntoCurrent(item._id)}
                  >
                    Load Saved Analysis
                  </button>
                  <button
                    type="button"
                    className="submissions-analyze-btn ghost"
                    disabled={!analysisById[item._id] || !getSelectedSavedAnalysis(item._id)}
                    onClick={() =>
                      setCompareOpenById((prev) => ({
                        ...prev,
                        [item._id]: !prev[item._id],
                      }))
                    }
                  >
                    {compareOpenById[item._id] ? "Hide Compare" : "Side-by-Side Compare"}
                  </button>
                </div>
                {historyById[item._id].map((entry, index) => (
                  <div className="mistake-analysis saved" key={`${item._id}-saved-${index}`}>
                    <div className="mistake-row">
                      <strong>Saved:</strong>{" "}
                      {entry.createdAt ? new Date(entry.createdAt).toLocaleString() : "-"}
                    </div>
                    <div className="mistake-row">
                      <strong>Mistake Type:</strong> {entry.mistakeType}
                    </div>
                    <div className="mistake-row">
                      <strong>Root Cause:</strong> {entry.rootCause}
                    </div>
                  </div>
                ))}

                {compareOpenById[item._id] &&
                  analysisById[item._id] &&
                  getSelectedSavedAnalysis(item._id) && (
                    <div className="analysis-compare">
                      <h4>Current vs Saved</h4>
                      <div className="analysis-compare-grid">
                        <div className="analysis-column">
                          <h5>Current Analysis</h5>
                          <p>
                            <strong>Mistake Type:</strong> {analysisById[item._id].mistakeType}
                          </p>
                          <p>
                            <strong>Root Cause:</strong> {analysisById[item._id].rootCause}
                          </p>
                          <strong>Corrected Approach</strong>
                          <ul>
                            {(analysisById[item._id].correctedApproach || []).map((step, idx) => (
                              <li key={`${item._id}-curr-step-${idx}`}>{step}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="analysis-column">
                          <h5>Saved Analysis</h5>
                          <p>
                            <strong>Mistake Type:</strong>{" "}
                            {getSelectedSavedAnalysis(item._id).mistakeType}
                          </p>
                          <p>
                            <strong>Root Cause:</strong>{" "}
                            {getSelectedSavedAnalysis(item._id).rootCause}
                          </p>
                          <strong>Corrected Approach</strong>
                          <ul>
                            {(getSelectedSavedAnalysis(item._id).correctedApproach || []).map(
                              (step, idx) => (
                                <li key={`${item._id}-saved-step-${idx}`}>{step}</li>
                              )
                            )}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}



