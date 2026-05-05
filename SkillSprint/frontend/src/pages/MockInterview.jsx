import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";
import mockProblems from "../data/leetcodeProblems.meta";
import "../styles/mockinterview.css";

const DEFAULT_DURATION = 3600;

export default function MockInterview() {
  const sessionKey = "mockInterview:start";
  const durationKey = "mockInterview:duration";
  const readSession = () => {
    const savedStart = localStorage.getItem(sessionKey);
    const savedDuration = Number(localStorage.getItem(durationKey)) || DEFAULT_DURATION;
    if (savedStart) {
      const startAt = Number(savedStart);
      if (startAt) {
        const elapsed = Math.floor((Date.now() - startAt) / 1000);
        const remaining = savedDuration - elapsed;
        if (remaining > 0) {
          return { savedDuration, timeLeft: remaining, started: true };
        }
      }
    }
    return { savedDuration, timeLeft: savedDuration, started: false };
  };

  const [sessionStarted, setSessionStarted] = useState(() => readSession().started);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [duration, setDuration] = useState(() => readSession().savedDuration);
  const [timeLeft, setTimeLeft] = useState(() => readSession().timeLeft);
  const [summary, setSummary] = useState(null);
  const [showSummary, setShowSummary] = useState(false);
  const [dayKey] = useState(() => Math.floor(Date.now() / (1000 * 60 * 60 * 24)));

  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  }, []);

  const problems = useMemo(() => {
    if (!Array.isArray(mockProblems) || mockProblems.length === 0) return [];
    const startIndex = dayKey % mockProblems.length;
    const picks = [];
    for (let i = 0; i < 3; i += 1) {
      picks.push(mockProblems[(startIndex + i) % mockProblems.length]);
    }
    return picks;
  }, [dayKey]);

  useEffect(() => {
    if (!sessionStarted || sessionExpired) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setSessionExpired(true);
          setSessionStarted(false);
          localStorage.removeItem(sessionKey);
          localStorage.removeItem(durationKey);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [sessionStarted, sessionExpired]);

  const formatTime = (seconds) => {
    const total = Math.max(0, seconds);
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const secs = total % 60;
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const startSession = () => {
    const startAt = Date.now();
    localStorage.setItem(sessionKey, String(startAt));
    localStorage.setItem(durationKey, String(duration));
    setSessionStarted(true);
    setSessionExpired(false);
    setTimeLeft(duration);
  };

  const buildSummary = (summaryData) => {
    const solvedSet = new Set(
      (summaryData?.solvedProblems || []).map((item) => item.problemSlug)
    );
    const pointsMap = new Map(
      (summaryData?.ranking?.problems || []).map((item) => [item.problemSlug, item.points])
    );
    const rows = problems.map((problem) => ({
      slug: problem.slug,
      title: problem.title,
      difficulty: problem.difficulty,
      solved: solvedSet.has(problem.slug),
      points: pointsMap.get(problem.slug) || 0,
    }));
    const solvedCount = rows.filter((row) => row.solved).length;
    const totalPoints = rows.reduce(
      (sum, row) => sum + (row.solved ? row.points : 0),
      0
    );
    return { rows, solvedCount, totalPoints };
  };

  const finishSession = async () => {
    try {
      if (!user?.id) return;
      const res = await axios.get(`/api/stats/summary/${user.id}`);
      setSummary(buildSummary(res.data || {}));
      setShowSummary(true);
      localStorage.removeItem(sessionKey);
      localStorage.removeItem(durationKey);
      setSessionStarted(false);
      setSessionExpired(false);
      setTimeLeft(duration);
    } catch {
      setSummary(buildSummary({}));
      setShowSummary(true);
      localStorage.removeItem(sessionKey);
      localStorage.removeItem(durationKey);
      setSessionStarted(false);
      setSessionExpired(false);
      setTimeLeft(duration);
    }
  };

  return (
    <div className="mock-interview">
      <div className="mock-interview-hero">
        <div>
          <h1>Mock Interview</h1>
          <p>Simulate a focused interview round with 3 problems.</p>
        </div>
        <div className="mock-interview-timer">
          <span>{sessionExpired ? "Session Ended" : "Time Left"}</span>
          <strong>{formatTime(timeLeft)}</strong>
        </div>
      </div>

      <div className="mock-interview-controls">
        {!sessionStarted && !sessionExpired && (
          <label>
            Timebox
            <select value={duration} onChange={(e) => setDuration(Number(e.target.value))}>
              <option value={3600}>60 min</option>
            </select>
          </label>
        )}
        {!sessionStarted && !sessionExpired && (
          <button type="button" className="action-btn" onClick={startSession}>
            Start Session
          </button>
        )}
        {sessionStarted && (
          <button type="button" className="ghost-btn" onClick={finishSession}>
            Finish Session
          </button>
        )}
        {sessionExpired && (
          <button type="button" className="ghost-btn" onClick={finishSession}>
            View Summary
          </button>
        )}
      </div>

      <div className="mock-interview-grid">
        {problems.map((problem) => {
          const statement =
            typeof problem?.statement === "string" ? problem.statement.trim() : "";
          const previewBase =
            statement || "Open this problem to view the full statement and examples.";
          const preview =
            previewBase.length > 120 ? `${previewBase.slice(0, 120)}...` : previewBase;
          return (
            <div className="mock-interview-card" key={problem.slug}>
              <div className="mock-interview-meta">
                <span className={`difficulty ${problem.difficulty.toLowerCase()}`}>
                  {problem.difficulty}
                </span>
                <span>{(problem.topics || []).slice(0, 2).join(", ")}</span>
              </div>
              <h3>{problem.title}</h3>
              <p>{preview}</p>
              <Link to={`/mock-tests/${problem.slug}`} className="action-btn">
                Start Problem
              </Link>
            </div>
          );
        })}
      </div>

      {showSummary && summary && (
        <div className="mock-interview-modal" onClick={() => setShowSummary(false)}>
          <div
            className="mock-interview-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setShowSummary(false)}
            >
              Close
            </button>
            <h3>Session Summary</h3>
            <p className="modal-muted">
              Solved: <strong>{summary.solvedCount}</strong> / {summary.rows.length}
            </p>
            <p className="modal-muted">
              Points earned: <strong>{summary.totalPoints}</strong>
            </p>
            <div className="summary-list">
              {summary.rows.map((row) => (
                <div className="summary-row" key={row.slug}>
                  <div>
                    <strong>{row.title}</strong>
                    <span className="modal-sub">
                      {row.difficulty} - {row.slug}
                    </span>
                  </div>
                  <span>{row.solved ? "Solved" : "Pending"}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



