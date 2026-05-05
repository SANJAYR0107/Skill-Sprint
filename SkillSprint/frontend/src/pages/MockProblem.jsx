import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "../api/axios";
import mockProblemsMeta from "../data/leetcodeProblems.meta";
import problemLoaders from "../data/problems/manifest";
import { trackEvent } from "../utils/analytics";
import "../styles/mocktests.css";

const DEFAULT_STARTERS = {
  python: `# Read input from stdin and print output to stdout
# Example:
# import sys
# data = sys.stdin.read().strip().split()
# n = int(data[0])
# print(n)
`,
  java: `// Read input from stdin and print output to stdout
// Example:
// import java.io.*;
// import java.util.*;
// public class Main {
//   public static void main(String[] args) throws Exception {
//     BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
//     String input = br.readLine();
//     System.out.println(input);
//   }
// }
`,
  c: `// Read input from stdin and print output to stdout
// Example:
// #include <stdio.h>
// int main() {
//   int n; if (scanf("%d", &n) != 1) return 0;
//   printf("%d", n);
//   return 0;
// }
`,
  cpp: `// Read input from stdin and print output to stdout
// Example:
// #include <bits/stdc++.h>
// using namespace std;
// int main() {
//   ios::sync_with_stdio(false);
//   cin.tie(nullptr);
//   int n; if (!(cin >> n)) return 0;
//   cout << n;
//   return 0;
// }
`,
};

const ATTEMPT_TIMEBOXES = [900, 1800, 2700, 3600];

export default function MockProblem() {
  const { slug } = useParams();

  const [problem, setProblem] = useState(null);
  const [problemsLoading, setProblemsLoading] = useState(true);
  const [language, setLanguage] = useState("java");

  useEffect(() => {
    let active = true;
    const loadProblem = async () => {
      setProblemsLoading(true);
      setProblem(null);
      const loader = problemLoaders[slug];
      if (!loader) {
        if (active) setProblemsLoading(false);
        return;
      }
      try {
        const mod = await loader();
        if (!active) return;
        setProblem(mod?.default || null);
      } catch {
        if (!active) return;
        setProblem(null);
      } finally {
        if (active) setProblemsLoading(false);
      }
    };
    loadProblem();
    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!problem?.slug) return;
    trackEvent("problem_opened", {
      slug: problem.slug,
      difficulty: problem.difficulty,
      topics: problem.topics || [],
    });
  }, [problem?.slug, problem?.difficulty, problem?.topics]);

  const dailyChallengeSlug = useMemo(() => {
    if (!Array.isArray(mockProblemsMeta) || mockProblemsMeta.length === 0) return null;
    const today = new Date();
    const key = Math.floor(today.getTime() / (1000 * 60 * 60 * 24));
    const index = key % mockProblemsMeta.length;
    return mockProblemsMeta[index]?.slug || null;
  }, []);

  const storageKey = useMemo(
    () => (problem ? `mockSolution:${problem.slug}:${language}` : ""),
    [problem, language]
  );

  const attemptKey = useMemo(
    () => (problem ? `attempt:${problem.slug}` : ""),
    [problem]
  );
  const durationKey = useMemo(
    () => (problem ? `attempt:${problem.slug}:duration` : ""),
    [problem]
  );
  const hintKey = useMemo(
    () => (problem ? `hints:${problem.slug}` : ""),
    [problem]
  );

  const [solution, setSolution] = useState("");
  const [runResults, setRunResults] = useState(null);
  const [runError, setRunError] = useState("");
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [runMode, setRunMode] = useState("quick");

  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [commentError, setCommentError] = useState("");
  const [commentMessage, setCommentMessage] = useState("");

  const [attemptCount, setAttemptCount] = useState(0);
  const [attemptHistory, setAttemptHistory] = useState([]);
  const [attemptStarted, setAttemptStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(3600);
  const [attemptDuration, setAttemptDuration] = useState(3600);
  const [attemptExpired, setAttemptExpired] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [lastSubmission, setLastSubmission] = useState(null);
  const [submitSummary, setSubmitSummary] = useState(null);
  const [showSubmitSummary, setShowSubmitSummary] = useState(false);
  const [hintsUnlocked, setHintsUnlocked] = useState(0);
  const [showClusters, setShowClusters] = useState(false);
  const [clusterLoading, setClusterLoading] = useState(false);
  const [clusterError, setClusterError] = useState("");
  const [clusters, setClusters] = useState([]);
  const abandonStateRef = useRef({
    slug: "",
    attemptStarted: false,
    attemptExpired: false,
    language: "java",
    timeLeft: 0,
  });

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  });

  const resolveSkill = () => {
    const lang = String(language || "").toLowerCase();
    if (lang === "python") return "Python";
    if (lang === "java") return "Java";

    const topics = Array.isArray(problem?.topics)
      ? problem.topics.map((item) => String(item || "").toLowerCase())
      : [];
    const isWeb = topics.some((topic) =>
      ["web", "html", "css", "javascript", "js", "sql", "frontend", "backend"].includes(topic)
    );
    if (isWeb) return "Web";

    return "DSA";
  };

  const normalizeInput = (value) => {
    let next = value || "";
    let prev = "";
    while (next !== prev) {
      prev = next;
      next = next
        .replace(/&amp;lt;/g, "<")
        .replace(/&amp;gt;/g, ">")
        .replace(/&amp;amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&");
    }
    return next;
  };

  const resolveApiError = (err, fallback) => {
    const apiMessage =
      err?.response?.data?.error ||
      err?.response?.data?.message ||
      err?.message;
    if (apiMessage) return apiMessage;
    if (err?.code === "ERR_NETWORK") {
      return "Cannot reach backend service. Start backend server and judge, then retry.";
    }
    return fallback;
  };

  const getFallbackHints = (item) => {
    if (!item) return [];
    const topicHints = {
      arrays: "Consider a single pass with extra space to track seen elements.",
      hash: "A hash map or set can reduce lookup time.",
      dp: "Try defining a state and transition; build up from base cases.",
      greedy: "Look for a locally optimal choice that leads to a global optimum.",
      graphs: "Model the problem as a graph and traverse with BFS/DFS.",
      bfs: "BFS helps with shortest path or level-order exploration.",
      dfs: "DFS helps explore components or backtracking states.",
      strings: "Think about sliding window or prefix matching.",
      math: "Simplify the formula and look for combinatorial counts.",
    };
    const difficultyHint =
      item.difficulty === "Hard"
        ? "Break the problem into subproblems; write down a clear recurrence."
        : item.difficulty === "Medium"
        ? "Try to optimize a brute-force solution using a data structure."
        : "Start with a straightforward solution and improve if needed.";
    const hints = [];
    (item.topics || []).forEach((topic) => {
      const hint = topicHints[topic];
      if (hint && !hints.includes(hint)) hints.push(hint);
    });
    hints.push(difficultyHint);
    return hints;
  };

  const hintList = useMemo(() => {
    if (!problem) return [];
    const base = Array.isArray(problem.hints) ? problem.hints : [];
    const fallback = getFallbackHints(problem);
    const merged = [...base, ...fallback].filter(Boolean);
    return merged.slice(0, 3);
  }, [problem]);

  const getPoints = (difficulty) => {
    if (difficulty === "Hard") return 30;
    if (difficulty === "Medium") return 20;
    return 10;
  };

  const getElapsedSeconds = () => {
    if (!attemptKey) return 0;
    const raw = localStorage.getItem(attemptKey);
    if (!raw) return 0;
    const startAt = Number(raw);
    if (!startAt) return 0;
    return Math.max(0, Math.floor((Date.now() - startAt) / 1000));
  };

  const startAttempt = () => {
    if (!attemptKey) return;
    const startAt = Date.now();
    localStorage.setItem(attemptKey, String(startAt));
    if (durationKey) {
      localStorage.setItem(durationKey, String(attemptDuration));
    }
    setAttemptStarted(true);
    setAttemptExpired(false);
    setTimeLeft(attemptDuration);
    setShowWarning(false);
  };

  const formatTime = (seconds) => {
    const total = Math.max(0, seconds);
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const secs = total % 60;
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const formatDateTime = (value) => {
    if (!value) return "—";
    return new Date(value).toLocaleString();
  };

  useEffect(() => {
    if (!hintKey) return;
    const raw = localStorage.getItem(hintKey);
    const stored = Number(raw);
    setHintsUnlocked(Number.isFinite(stored) ? stored : 0);
  }, [hintKey]);

  useEffect(() => {
    abandonStateRef.current = {
      slug: problem?.slug || "",
      attemptStarted,
      attemptExpired,
      language,
      timeLeft,
    };
  }, [problem?.slug, attemptStarted, attemptExpired, language, timeLeft]);

  useEffect(() => {
    return () => {
      const state = abandonStateRef.current;
      if (state.slug && state.attemptStarted && !state.attemptExpired) {
        trackEvent("abandon_problem", {
          slug: state.slug,
          language: state.language,
          timeLeft: state.timeLeft,
        });
      }
    };
  }, [problem?.slug]);

  useEffect(() => {
    if (problem?.slug) {
      localStorage.setItem("lastAttemptSlug", problem.slug);
    }
    if (!storageKey) return;
    const saved = localStorage.getItem(storageKey) || "";
    const normalized = normalizeInput(saved);
    setSolution(normalized);
    if (normalized !== saved) {
      localStorage.setItem(storageKey, normalized);
    }
  }, [storageKey, problem?.slug]);

  useEffect(() => {
    if (!attemptKey) return;
    const raw = localStorage.getItem(attemptKey);
    const storedDuration = durationKey ? Number(localStorage.getItem(durationKey)) : NaN;
    const duration = ATTEMPT_TIMEBOXES.includes(storedDuration) ? storedDuration : 3600;
    setAttemptDuration(duration);
    setAttemptStarted(false);
    setAttemptExpired(false);
    setTimeLeft(duration);
    if (!raw) return;
    const startAt = Number(raw);
    if (!startAt) return;
    const elapsed = Math.floor((Date.now() - startAt) / 1000);
    const remaining = duration - elapsed;
    if (remaining > 0) {
      setTimeLeft(remaining);
    } else {
      setAttemptExpired(true);
      setAttemptStarted(false);
      setTimeLeft(0);
      localStorage.removeItem(attemptKey);
      if (durationKey) {
        localStorage.removeItem(durationKey);
      }
    }
  }, [attemptKey, durationKey]);

  useEffect(() => {
    if (!attemptStarted || attemptExpired) return;
    const timerId = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setAttemptExpired(true);
          setAttemptStarted(false);
          if (attemptKey) {
            localStorage.removeItem(attemptKey);
          }
          if (durationKey) {
            localStorage.removeItem(durationKey);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerId);
  }, [attemptStarted, attemptExpired, attemptKey, durationKey]);

  useEffect(() => {
    if (!attemptStarted || attemptExpired) return;
    if (timeLeft <= 600 && timeLeft > 0) {
      setShowWarning(true);
    } else {
      setShowWarning(false);
    }
  }, [timeLeft, attemptStarted, attemptExpired]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;
    const refreshUser = async () => {
      try {
        const res = await axios.get("/api/users/me");
        const freshUser = res.data?.user || null;
        if (freshUser) {
          setUser(freshUser);
          localStorage.setItem("user", JSON.stringify(freshUser));
        }
      } catch {
        // Ignore refresh errors.
      }
    };
    refreshUser();
  }, []);

  useEffect(() => {
    const loadComments = async () => {
      if (!problem?.slug) return;
      try {
        const res = await axios.get(`/api/comments/${problem.slug}`);
        setComments(res.data?.comments || []);
      } catch (err) {
        setCommentError(resolveApiError(err, "Failed to load comments"));
      }
    };
    loadComments();
  }, [problem?.slug]);

  useEffect(() => {
    const loadAttempts = async () => {
      if (!user?.id) return;
      try {
        const res = await axios.get(`/api/stats/progress/${user.id}`);
        const list = res.data?.attemptsByProblem || [];
        const match = list.find((item) => item.slug === problem?.slug);
        setAttemptCount(match?.count || 0);
      } catch {
        // Ignore attempt fetch errors.
      }
    };
    loadAttempts();
  }, [user?.id, problem?.slug]);

  const loadAttemptHistory = useCallback(async () => {
    if (!user?.id || !problem?.slug) return;
    try {
      const res = await axios.get(
        `/api/submissions/${user.id}?type=submit&slug=${problem.slug}&limit=20`
      );
      setAttemptHistory(res.data?.submissions || []);
    } catch {
      // Ignore history errors.
    }
  }, [user?.id, problem?.slug]);

  useEffect(() => {
    loadAttemptHistory();
  }, [loadAttemptHistory]);

  const createSubmission = async (type) => {
    if (!user?.id) return null;
    try {
      const res = await axios.post("/api/submissions", {
        userId: user.id,
        problemSlug: problem.slug,
        problemTitle: problem.title,
        language,
        type,
        skill: resolveSkill(),
        difficulty: problem.difficulty,
        source: type === "submit" ? normalizeInput(solution) : "",
      });
      return res.data?.submission?._id || null;
    } catch {
      return null;
    }
  };

  const updateSubmission = async (submissionId, payload) => {
    if (!submissionId) return;
    try {
      await axios.patch(`/api/submissions/${submissionId}`, payload);
    } catch {
      // Ignore update errors.
    }
  };

  if (problemsLoading) {
    return (
      <div className="mocktests">
        <div className="mocktests-hero">
          <h1>Loading Problem...</h1>
          <p>Please wait while we load problem details.</p>
        </div>
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="mocktests">
        <div className="mocktests-hero">
          <h1>Problem Not Found</h1>
          <p>We could not find that mock problem.</p>
        </div>
        <Link className="problem-back" to="/mock-tests">
          Back to Mock Tests
        </Link>
      </div>
    );
  }

  const fullTestcases = problem.testcases || [];
  const quickTestcases = fullTestcases.slice(0, 1);

  return (
    <div className="mocktests">
      <div className="mocktests-hero">
        <h1>{problem.title}</h1>
        <p className="problem-subtitle">
          {problem.difficulty} • {problem.topics.join(", ")}
        </p>
      </div>

      <div className="timer-bar">
        {attemptStarted && !attemptExpired && (
          <span>Time Left: {formatTime(timeLeft)}</span>
        )}
        {!attemptStarted && !attemptExpired && (
          <span>Attempt not started</span>
        )}
        {attemptExpired && (
          <span className="attempt-expired">Time is up</span>
        )}
      </div>

      {showWarning && (
        <div className="attempt-warning">
          Only 10 minutes left. Finish and submit soon.
        </div>
      )}


      {!attemptStarted && (
        <div className="pre-attempt">
          <div className="pre-attempt-card">
            <h3>{attemptExpired ? "Time is up" : "Start Attempt"}</h3>
            <p>
              {attemptExpired
                ? "Your previous attempt ended. Select a timebox and start a new attempt."
                : "Select a timebox and click start to unlock the problem statement."}
            </p>
            <div className="timebox-row">
              <label>
                Timebox
                <select
                  value={attemptDuration}
                  onChange={(e) => setAttemptDuration(Number(e.target.value))}
                >
                  <option value={900}>15 mins</option>
                  <option value={1800}>30 mins</option>
                  <option value={2700}>45 mins</option>
                  <option value={3600}>60 mins</option>
                </select>
              </label>
            </div>
            <button type="button" className="run-btn" onClick={startAttempt}>
              {attemptExpired ? "Start New Attempt" : "Start Attempt"}
            </button>
          </div>
          <div className="attempt-history">
            <h4>Your attempts</h4>
            {attemptHistory.length === 0 && (
              <p className="problem-note">No submissions yet. Start an attempt to begin.</p>
            )}
            <div className="attempt-history-grid">
              {attemptHistory.map((item, index) => {
                const duration = Number(item.elapsedSeconds || 0);
                const completedAt = item.createdAt ? new Date(item.createdAt) : null;
                const startedAt =
                  completedAt && duration
                    ? new Date(completedAt.getTime() - duration * 1000)
                    : null;
                return (
                  <div className="attempt-card" key={item._id || `${item.problemSlug}-${index}`}>
                    <div className="attempt-card-head">
                      <strong>Attempt {attemptHistory.length - index}</strong>
                      <span className={`status ${item.status}`}>{item.status}</span>
                    </div>
                    <div className="attempt-card-row">
                      <span>Started</span>
                      <span>{startedAt ? startedAt.toLocaleString() : "—"}</span>
                    </div>
                    <div className="attempt-card-row">
                      <span>Completed</span>
                      <span>{completedAt ? completedAt.toLocaleString() : "—"}</span>
                    </div>
                    <div className="attempt-card-row">
                      <span>Duration</span>
                      <span>{duration ? formatTime(duration) : "—"}</span>
                    </div>
                    <div className="attempt-card-row">
                      <span>Marks</span>
                      <span>
                        {(item.passedCount || 0)}/{item.totalCount || 0}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {attemptStarted && (
      <div className="problem-detail">
        <div className="problem-section">
          <h3>Problem Statement</h3>
          <p className="problem-placeholder">{problem.statement}</p>
          {problem.ioFormat && (
            <p className="problem-io">I/O Format: {problem.ioFormat}</p>
          )}
          {problem.examples?.length > 0 && (
            <div className="problem-examples">
              <h4>Examples</h4>
              {problem.examples.map((ex, index) => (
                <div className="example-card" key={`${problem.slug}-ex-${index}`}>
                  <div>
                    <strong>Input</strong>
                    <pre>{ex.input}</pre>
                  </div>
                  <div>
                    <strong>Output</strong>
                    <pre>{ex.output}</pre>
                  </div>
                  {ex.explanation && (
                    <p className="example-note">{ex.explanation}</p>
                  )}
                </div>
              ))}
            </div>
          )}
          {hintList.length > 0 && (
            <div className="hints-panel">
              <div className="hints-header">
                <h4>Hints</h4>
                <button
                  type="button"
                  className="ghost-btn"
                  disabled={hintsUnlocked >= Math.min(2, hintList.length)}
                  onClick={() => {
                    const next = Math.min(hintsUnlocked + 1, Math.min(2, hintList.length));
                    setHintsUnlocked(next);
                    if (hintKey) {
                      localStorage.setItem(hintKey, String(next));
                    }
                    trackEvent("hint_used", {
                      slug: problem.slug,
                      unlockedCount: next,
                    });
                  }}
                >
                  Unlock Hint
                </button>
              </div>
              {hintsUnlocked === 0 && (
                <p className="problem-note">Unlock up to 2 hints per problem.</p>
              )}
              {hintList.slice(0, hintsUnlocked).map((hint, index) => (
                <div className="hint-item" key={`${problem.slug}-hint-${index}`}>
                  <strong>Hint {index + 1}</strong>
                  <p>{hint}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="problem-section">
          <h3>Your Solution</h3>
          <div className="problem-toolbar">
            <label>
              Language
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="c">C</option>
                <option value="cpp">C++</option>
              </select>
            </label>
            <div className="run-toggle">
              <button
                type="button"
                className={runMode === "quick" ? "toggle-btn active" : "toggle-btn"}
                onClick={() => setRunMode("quick")}
              >
                Run Quick
              </button>
              <button
                type="button"
                className={runMode === "full" ? "toggle-btn active" : "toggle-btn"}
                onClick={() => setRunMode("full")}
              >
                Run Full
              </button>
            </div>
            <button
              type="button"
              className="ghost-btn"
              onClick={async () => {
                setCompareOpen(true);
                setLastSubmission(null);
                try {
                  const res = await axios.get(
                    `/api/submissions/${user?.id}?type=submit&slug=${problem.slug}&limit=1`
                  );
                  const item = res.data?.submissions?.[0] || null;
                  setLastSubmission(item);
                } catch {
                  // Ignore fetch errors.
                }
              }}
            >
              Compare Solutions
            </button>
            <button
              type="button"
              className="ghost-btn"
              onClick={async () => {
                setShowClusters(true);
                setClusterLoading(true);
                setClusterError("");
                setClusters([]);
                try {
                  const res = await axios.get(
                    `/api/submissions/${user?.id}?type=submit&status=failed&slug=${problem.slug}&limit=50`
                  );
                  const list = res.data?.submissions || [];
                  const map = new Map();
                  list.forEach((item) => {
                    let key = item.error || "";
                    if (!key && Array.isArray(item.results)) {
                      const failed = item.results.find((r) => !r.passed);
                      if (failed?.error) {
                        key = `Error: ${failed.error}`;
                      } else if (failed) {
                        key = `Expected ${failed.expected} but got ${failed.output}`;
                      }
                    }
                    if (!key) key = "Unknown failure";
                    const entry = map.get(key) || { key, count: 0 };
                    entry.count += 1;
                    map.set(key, entry);
                  });
                  const rows = Array.from(map.values()).sort((a, b) => b.count - a.count);
                  setClusters(rows);
                } catch (err) {
                  setClusterError(resolveApiError(err, "Failed to load error clusters."));
                } finally {
                  setClusterLoading(false);
                }
              }}
            >
              Error Clusters
            </button>
            <button
              type="button"
              className="ghost-btn"
              onClick={() => {
                const starter =
                  problem?.starter?.[language] ||
                  DEFAULT_STARTERS[language] ||
                  "";
                setSolution(starter);
                if (storageKey) {
                  localStorage.setItem(storageKey, starter);
                }
              }}
            >
              Load Starter
            </button>
            <button
              type="button"
              className="run-btn"
              disabled={running || !problem.testcases?.length || !attemptStarted || attemptExpired}
              onClick={async () => {
                setRunError("");
                setSubmitMessage("");
                setRunResults(null);
                if (!attemptStarted) {
                  setRunError("Start the attempt first.");
                  return;
                }
                if (attemptExpired) {
                  setRunError("Attempt time is over.");
                  return;
                }
                setRunning(true);

                const submissionId = await createSubmission("run");
                await updateSubmission(submissionId, { status: "running" });

                try {
                  const res = await axios.post("/api/mock-tests/run", {
                    language,
                    source: normalizeInput(solution),
                    testcases: runMode === "full" ? fullTestcases : quickTestcases,
                    problemSlug: problem.slug,
                  });
                  if (res.data?.ok === false) {
                    setRunError(res.data?.error || "Compilation failed.");
                    trackEvent("submission_run", {
                      slug: problem.slug,
                      language,
                      mode: runMode,
                      success: false,
                      error: res.data?.error || "Compilation failed.",
                    });
                    await updateSubmission(submissionId, {
                      status: "error",
                      error: res.data?.error || "Compilation failed.",
                    });
                  } else {
                    const results = res.data?.results || [];
                    setRunResults(results);
                    const passedCount = results.filter((r) => r.passed).length;
                    const totalCount = results.length;
                    await updateSubmission(submissionId, {
                      status: passedCount === totalCount ? "passed" : "failed",
                      passedCount,
                      totalCount,
                      results,
                    });
                    trackEvent("submission_run", {
                      slug: problem.slug,
                      language,
                      mode: runMode,
                      success: passedCount === totalCount,
                      passedCount,
                      totalCount,
                    });
                  }
                } catch (err) {
                  const message = resolveApiError(err, "Failed to run tests.");
                  setRunError(message);
                  trackEvent("submission_run", {
                    slug: problem.slug,
                    language,
                    mode: runMode,
                    success: false,
                    error: message,
                  });
                  await updateSubmission(submissionId, {
                    status: "error",
                    error: message,
                  });
                } finally {
                  setRunning(false);
                }
              }}
            >
              {running ? "Running..." : "Run Tests"}
            </button>
            <span className="timer-pill">
              {attemptExpired ? "Time Up" : attemptStarted ? formatTime(timeLeft) : "Not Started"}
            </span>
            <span className="attempt-pill">Attempts: {attemptCount}</span>
            <button
              type="button"
              className="submit-btn"
              disabled={submitting || !attemptStarted || attemptExpired}
              onClick={async () => {
                setSubmitMessage("");
                setShowSubmitSummary(false);
                setSubmitSummary(null);
                if (!attemptStarted) {
                  setSubmitMessage("Start the attempt first.");
                  return;
                }
                if (attemptExpired) {
                  setSubmitMessage("Attempt time is over.");
                  return;
                }
                let fullResults = [];
                try {
                  const resFull = await axios.post("/api/mock-tests/run", {
                    language,
                    source: normalizeInput(solution),
                    testcases: fullTestcases,
                    problemSlug: problem.slug,
                  });
                  if (resFull.data?.ok === false) {
                    setSubmitMessage(resFull.data?.error || "Compilation failed.");
                    return;
                  }
                  fullResults = resFull.data?.results || [];
                  setRunResults(fullResults);
                  // fullResults preview; final verdict comes from server judge.
                } catch (err) {
                  setSubmitMessage(resolveApiError(err, "Failed to run full tests."));
                  return;
                }

                setSubmitting(true);

                const submissionId = await createSubmission("submit");
                if (user?.id && problem?.slug) {
                  await axios.post("/api/stats/record-attempt", {
                    userId: user.id,
                    slug: problem.slug,
                  });
                }

                try {
                  if (!user?.id) {
                    setSubmitMessage("Please login again to submit.");
                    return;
                  }

                  const judgeRes = await axios.post(
                    `/api/submissions/${submissionId}/judge`,
                    { elapsedSeconds: getElapsedSeconds() }
                  );
                  if (judgeRes.data?.ok === false) {
                    setSubmitMessage(judgeRes.data?.error || "Failed to judge submission.");
                    return;
                  }
                  const judged = judgeRes.data?.submission || null;
                  const results = judged?.results || [];
                  const passedCount =
                    typeof judged?.passedCount === "number"
                      ? judged.passedCount
                      : results.filter((r) => r.passed).length;
                  const totalCount =
                    typeof judged?.totalCount === "number" ? judged.totalCount : results.length;
                  const isPassed = judged?.status === "passed";

                  setRunResults(results);

                  const summary = {
                    status: isPassed ? "Passed" : "Failed",
                    passedCount,
                    totalCount,
                    points: isPassed ? getPoints(problem.difficulty) : 0,
                    elapsed: getElapsedSeconds(),
                    submittedAt: new Date().toISOString(),
                    scoreTotal: judged?.scoreTotal || 0,
                    scoreBand: judged?.scoreBand || "needs_work",
                    scoreBreakdown: judged?.scoreBreakdown || null,
                  };

                  if (isPassed && dailyChallengeSlug && problem.slug === dailyChallengeSlug) {
                    try {
                      await axios.post(`/api/stats/daily-challenge/${user.id}/complete`, {
                        slug: problem.slug,
                      });
                    } catch {
                      // Ignore daily challenge errors.
                    }
                  }
                  if (isPassed) {
                    if (attemptKey) {
                      localStorage.removeItem(attemptKey);
                    }
                    if (durationKey) {
                      localStorage.removeItem(durationKey);
                    }
                    setAttemptStarted(false);
                    setAttemptExpired(false);
                    setTimeLeft(attemptDuration);
                  }
                  setSubmitSummary(summary);
                  setShowSubmitSummary(true);
                  trackEvent("submission_judged", {
                    slug: problem.slug,
                    language,
                    passed: isPassed,
                    passedCount,
                    totalCount,
                    scoreTotal: summary.scoreTotal,
                    scoreBand: summary.scoreBand,
                  });
                  trackEvent("session_completed", {
                    slug: problem.slug,
                    status: summary.status,
                    elapsedSeconds: summary.elapsed,
                  });
                  setSubmitMessage(
                    isPassed
                      ? "Submitted successfully! XP updated."
                      : "Submitted with failing tests. No XP awarded."
                  );
                } catch (err) {
                  const message = resolveApiError(err, "Failed to submit solution.");
                  setSubmitMessage(message);
                } finally {
                  setSubmitting(false);
                  loadAttemptHistory();
                }
              }}
            >
              {submitting ? "Submitting..." : "Submit"}
            </button>
          </div>
          <textarea
            className="solution-area"
            placeholder="Write your solution here..."
            value={solution}
            onChange={(e) => setSolution(normalizeInput(e.target.value))}
            disabled={!attemptStarted || attemptExpired}
          />
          {compareOpen && (
            <div className="results-panel">
              <h4>Compare Solutions</h4>
              <div className="compare-grid">
                <div>
                  <strong>Last Submitted</strong>
                  <pre>{lastSubmission?.source || "No previous submission."}</pre>
                </div>
                <div>
                  <strong>Current Draft</strong>
                  <pre>{solution || "Empty"}</pre>
                </div>
              </div>
              <button type="button" className="ghost-btn" onClick={() => setCompareOpen(false)}>
                Close
              </button>
            </div>
          )}
          {showClusters && (
            <div className="results-panel">
              <div className="summary-header">
                <h4>Error Clusters</h4>
                <button type="button" className="ghost-btn" onClick={() => setShowClusters(false)}>
                  Close
                </button>
              </div>
              {clusterLoading && <p className="problem-note">Loading clusters...</p>}
              {clusterError && <p className="problem-error">{clusterError}</p>}
              {!clusterLoading && !clusterError && clusters.length === 0 && (
                <p className="problem-note">No failed submissions yet.</p>
              )}
              {clusters.map((item) => (
                <div className="cluster-row" key={item.key}>
                  <div>
                    <strong>{item.key}</strong>
                    <span className="modal-sub">Occurrences: {item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="solution-actions">
            <button type="button" onClick={() => localStorage.setItem(storageKey, solution)}>
              Save Solution
            </button>
            <button
              type="button"
              className="ghost-btn"
              onClick={() => {
                setSolution("");
                localStorage.removeItem(storageKey);
              }}
            >
              Clear
            </button>
          </div>
          {!problem.testcases?.length && (
            <p className="problem-note">No automated testcases yet for this problem.</p>
          )}
          {runError && <p className="problem-error">{runError}</p>}
          {submitMessage && <p className="problem-note">{submitMessage}</p>}
          {showSubmitSummary && submitSummary && (
            <div className="results-panel submit-summary">
              <div className="summary-header">
                <h4>Session Summary</h4>
                <button
                  type="button"
                  className="ghost-btn"
                  onClick={() => setShowSubmitSummary(false)}
                >
                  Close
                </button>
              </div>
              <div className="summary-grid">
                <div className="summary-item">
                  <span>Status</span>
                  <strong>{submitSummary.status}</strong>
                </div>
                <div className="summary-item">
                  <span>Tests Passed</span>
                  <strong>
                    {submitSummary.passedCount}/{submitSummary.totalCount}
                  </strong>
                </div>
                <div className="summary-item">
                  <span>Time Spent</span>
                  <strong>{formatTime(submitSummary.elapsed)}</strong>
                </div>
                <div className="summary-item">
                  <span>Points Earned</span>
                  <strong>{submitSummary.points}</strong>
                </div>
                <div className="summary-item">
                  <span>Adaptive Score</span>
                  <strong>{submitSummary.scoreTotal}</strong>
                </div>
                <div className="summary-item">
                  <span>Score Band</span>
                  <strong>{submitSummary.scoreBand}</strong>
                </div>
              </div>
              {submitSummary.scoreBreakdown && (
                <div className="summary-breakdown">
                  <p className="problem-note">
                    Accuracy {(submitSummary.scoreBreakdown.accuracy * 100).toFixed(0)}% • Efficiency{" "}
                    {(submitSummary.scoreBreakdown.efficiency * 100).toFixed(0)}% • Time{" "}
                    {(submitSummary.scoreBreakdown.timeDiscipline * 100).toFixed(0)}%
                  </p>
                </div>
              )}
              <p className="problem-note">
                Submitted at {formatDateTime(submitSummary.submittedAt)}
              </p>
            </div>
          )}
          {runResults && (
            <div className="results-panel">
              <h4>Results</h4>
              {runResults.map((result, index) => (
                <div
                  key={`${problem.slug}-result-${index}`}
                  className={`result-row ${result.passed ? "pass" : "fail"}`}
                >
                  <div>
                    <strong>Input</strong>
                    <pre>{result.input}</pre>
                  </div>
                  <div>
                    <strong>Expected</strong>
                    <pre>{result.expected}</pre>
                  </div>
                  <div>
                    <strong>Output</strong>
                    <pre>{result.output}</pre>
                  </div>
                  {!result.passed && result.error && (
                    <p className="result-error">{result.error}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="problem-section">
          <h3>Discussion</h3>
          <p className="problem-note">Ask questions or share hints with others.</p>
          <div className="comment-box">
            <textarea
              className="solution-area"
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button
              type="button"
              className="run-btn"
              onClick={async () => {
                setCommentError("");
                setCommentMessage("");
                if (!commentText.trim()) {
                  setCommentError("Comment cannot be empty.");
                  return;
                }
                try {
                  const res = await axios.post(`/api/comments/${problem.slug}`, {
                    text: commentText.trim(),
                  });
                  if (res.data?.flagged) {
                    setCommentMessage("Comment submitted for review.");
                  } else {
                    setCommentMessage("Comment posted.");
                  }
                  setCommentText("");
                  const refreshed = await axios.get(`/api/comments/${problem.slug}`);
                  setComments(refreshed.data?.comments || []);
                } catch (err) {
                  setCommentError(resolveApiError(err, "Failed to post comment"));
                }
              }}
            >
              Post Comment
            </button>
            {commentError && <p className="problem-error">{commentError}</p>}
            {commentMessage && <p className="problem-note">{commentMessage}</p>}
          </div>

          <div className="comment-list">
            {comments.length === 0 && <div className="empty">No comments yet.</div>}
            {comments.map((comment) => (
              <div className="comment-item" key={comment._id}>
                <div className="comment-head">
                  <span>{comment.userName || "User"}</span>
                  <span>{new Date(comment.createdAt).toLocaleString()}</span>
                </div>
                <p>{comment.text}</p>
                <button
                  type="button"
                  className="ghost-btn"
                  onClick={async () => {
                    try {
                      await axios.post(`/api/comments/flag/${comment._id}`);
                      const refreshed = await axios.get(`/api/comments/${problem.slug}`);
                      setComments(refreshed.data?.comments || []);
                    } catch {
                      // Ignore flag errors.
                    }
                  }}
                >
                  Report
                </button>
              </div>
            ))}
          </div>
        </div>

        <Link className="problem-back" to="/mock-tests">
          Back to Mock Tests
        </Link>
      </div>
      )}
    </div>
  );
}










