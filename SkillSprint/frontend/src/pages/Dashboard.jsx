import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";
import mockProblems from "../data/leetcodeProblems.meta";
import "../styles/dashboard.css";

export default function Dashboard() {
  const FOCUS_DEFAULT_MINUTES = 25;
  const FOCUS_STORAGE_KEY = "skillsprint-focus-session";
  const [stats, setStats] = useState({
    problemsSolved: 0,
    streak: 0,
    xp: 0,
    testsPassed: 0,
    testsPassedUnique: 0,
  });
  const [weeklyXp, setWeeklyXp] = useState([0, 0, 0, 0, 0, 0, 0]);
  const [weeklyXpLast, setWeeklyXpLast] = useState([0, 0, 0, 0, 0, 0, 0]);
  const [weeklyXpView, setWeeklyXpView] = useState("current");
  const [summary, setSummary] = useState({
    passedSubmissions: [],
    solvedProblems: [],
    login: { streak: 0, lastLoginAt: null },
    ranking: { totalPoints: 0, problems: [] },
    attempts: { total: 0, problems: [] },
    weeklyGoal: { target: 5, weekStart: null, solved: 0 },
    streakSave: { available: 0, lastUsedAt: null },
    badges: [],
    dailyChallenge: { streak: 0, lastCompletedAt: null },
    missions: { claimedToday: [], bonusXpToday: 0, progress: { loginToday: false, passedToday: 0 } },
  });
  const [activePanel, setActivePanel] = useState("");
  const [goalInput, setGoalInput] = useState("5");
  const [goalMessage, setGoalMessage] = useState("");
  const [focusMinutes, setFocusMinutes] = useState(FOCUS_DEFAULT_MINUTES);
  const [focusRemaining, setFocusRemaining] = useState(FOCUS_DEFAULT_MINUTES * 60);
  const [focusRunning, setFocusRunning] = useState(false);
  const [focusCompletedToday, setFocusCompletedToday] = useState(0);
  const [reviewSubmission, setReviewSubmission] = useState(null);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [showMoreActions, setShowMoreActions] = useState(false);
  const [interviewReadiness, setInterviewReadiness] = useState({
    score: 0,
    level: "Needs Focus",
    hint: "Start with daily tasks below. Small daily progress will raise this score.",
  });
  const closeMoreActions = () => setShowMoreActions(false);

  const normalizeLoginStreak = (login) => {
    const streak = Number(login?.streak) || 0;
    if (streak > 0) return streak;
    if (!login?.lastLoginAt) return 0;

    const lastLoginAt = new Date(login.lastLoginAt);
    if (Number.isNaN(lastLoginAt.getTime())) return 0;

    const todayUtc = new Date().toISOString().slice(0, 10);
    const lastUtc = lastLoginAt.toISOString().slice(0, 10);
    return lastUtc === todayUtc ? 1 : 0;
  };

  const dailyChallenge = useMemo(() => {
    if (!Array.isArray(mockProblems) || mockProblems.length === 0) return null;
    const today = new Date();
    const key = Math.floor(today.getTime() / (1000 * 60 * 60 * 24));
    const index = key % mockProblems.length;
    return mockProblems[index];
  }, []);

  const lastAttemptSlug = useMemo(() => {
    try {
      return localStorage.getItem("lastAttemptSlug");
    } catch {
      return null;
    }
  }, []);

  const topicWeakness = useMemo(() => {
    if (!summary.attempts?.problems?.length) return [];
    const attemptsMap = new Map();
    summary.attempts.problems.forEach((item) => {
      attemptsMap.set(item.problemSlug, item.total || 0);
    });
    const solvedSet = new Set((summary.solvedProblems || []).map((p) => p.problemSlug));
    const topicMap = new Map();
    mockProblems.forEach((problem) => {
      const attempts = attemptsMap.get(problem.slug) || 0;
      const solved = solvedSet.has(problem.slug) ? 1 : 0;
      (problem.topics || []).forEach((topic) => {
        const entry = topicMap.get(topic) || { topic, attempted: 0, solved: 0 };
        entry.attempted += attempts;
        entry.solved += solved;
        topicMap.set(topic, entry);
      });
    });
    return Array.from(topicMap.values())
      .map((item) => ({
        ...item,
        accuracy: item.attempted ? Math.round((item.solved / item.attempted) * 100) : 0,
      }))
      .sort((a, b) => a.accuracy - b.accuracy);
  }, [summary]);

  const streakRisk = useMemo(() => {
    const streak = normalizeLoginStreak(summary.login);
    const lastLoginAt = summary.login?.lastLoginAt ? new Date(summary.login.lastLoginAt) : null;
    if (!lastLoginAt || Number.isNaN(lastLoginAt.getTime()) || streak < 1) return null;

    const now = new Date();
    const todayUtc = now.toISOString().slice(0, 10);
    const lastUtc = lastLoginAt.toISOString().slice(0, 10);
    if (todayUtc === lastUtc) return null;

    const diffDays = Math.floor((now.getTime() - lastLoginAt.getTime()) / (1000 * 60 * 60 * 24));
    return {
      diffDays,
      saves: Number(summary.streakSave?.available) || 0,
      streak,
    };
  }, [summary]);

  const smartWeeklyGoal = useMemo(() => {
    const solvedThisWeek = Number(summary.weeklyGoal?.solved) || 0;
    const totalPoints = Number(summary.ranking?.totalPoints) || 0;
    const solvedTotal = Math.max(1, Number(summary.solvedProblems?.length) || 0);
    const avgXpPerSolve = Math.max(10, Math.round(totalPoints / solvedTotal));

    const today = new Date();
    const utcDay = today.getUTCDay(); // 0=Sun
    const mondayIndex = utcDay === 0 ? 6 : utcDay - 1; // 0=Mon..6=Sun
    const elapsedDays = Math.max(1, mondayIndex + 1);

    const weekXp = weeklyXp.reduce((sum, value) => sum + (Number(value) || 0), 0);
    const projectedSolvedByPace = Math.round((solvedThisWeek / elapsedDays) * 7);
    const projectedSolvedByXp = Math.round((weekXp / elapsedDays) * (7 / avgXpPerSolve));

    const blendedProjection = Math.round(
      projectedSolvedByPace * 0.65 + projectedSolvedByXp * 0.35
    );
    const currentTarget = Number(summary.weeklyGoal?.target) || 5;
    const recommended = Math.max(solvedThisWeek + 1, Math.min(50, Math.max(1, blendedProjection || currentTarget)));
    const delta = recommended - currentTarget;

    return {
      recommended,
      delta,
      projectedSolvedByPace,
      projectedSolvedByXp,
      avgXpPerSolve,
    };
  }, [summary, weeklyXp]);

  const focusClock = useMemo(() => {
    const minutes = Math.floor(focusRemaining / 60);
    const seconds = focusRemaining % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }, [focusRemaining]);

  const readinessGuide = useMemo(() => {
    const score = Math.max(0, Math.min(100, Number(interviewReadiness.score) || 0));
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
  }, [interviewReadiness.score]);

  const heatmapData = useMemo(() => {
    const countByDate = new Map();
    (summary.passedSubmissions || []).forEach((item) => {
      const date = item?.createdAt ? new Date(item.createdAt) : null;
      if (!date || Number.isNaN(date.getTime())) return;
      const key = date.toISOString().slice(0, 10);
      countByDate.set(key, (countByDate.get(key) || 0) + 1);
    });

    const days = [];
    for (let i = 29; i >= 0; i -= 1) {
      const date = new Date();
      date.setUTCDate(date.getUTCDate() - i);
      const key = date.toISOString().slice(0, 10);
      days.push({
        key,
        label: date.toLocaleDateString(undefined, { month: "short", day: "numeric" }),
        count: countByDate.get(key) || 0,
      });
    }
    return days;
  }, [summary]);

  const passedSubmissionsList = useMemo(() => {
    return Array.isArray(summary.passedSubmissions) ? summary.passedSubmissions : [];
  }, [summary]);

  const smartRevisionQueue = useMemo(() => {
    const solvedSet = new Set((summary.solvedProblems || []).map((item) => item.problemSlug));
    const seen = new Set();
    const pool = [];

    mockProblems.forEach((problem) => {
      if (!problem?.slug || solvedSet.has(problem.slug)) return;
      if (seen.has(problem.slug)) return;
      seen.add(problem.slug);
      pool.push(problem);
    });

    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    return pool.slice(0, 5);
  }, [summary]);

  const dailyMissions = useMemo(() => {
    const loginToday = Boolean(summary.missions?.progress?.loginToday);
    const passedToday = Number(summary.missions?.progress?.passedToday) || 0;
    return [
      {
        id: "login_today",
        label: "Login today",
        reward: 10,
        completed: loginToday,
        progress: `${loginToday ? 1 : 0}/1`,
      },
      {
        id: "solve_today",
        label: "Solve 1 problem today",
        reward: 15,
        completed: passedToday >= 1,
        progress: `${Math.min(1, passedToday)}/1`,
      },
      {
        id: "two_passes",
        label: "Pass 2 submissions today",
        reward: 20,
        completed: passedToday >= 2,
        progress: `${Math.min(2, passedToday)}/2`,
      },
    ];
  }, [summary]);

  const dailyBonusXp = useMemo(() => {
    return Number(summary.missions?.bonusXpToday) || 0;
  }, [summary]);

  useEffect(() => {
    try {
      const today = new Date().toISOString().slice(0, 10);
      const raw = localStorage.getItem(FOCUS_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      const savedMinutes = Number(parsed?.minutes) || FOCUS_DEFAULT_MINUTES;
      const savedRemaining = Number(parsed?.remaining) || savedMinutes * 60;
      const savedCompleted = Number(parsed?.completedToday) || 0;
      const savedDate = parsed?.date || today;
      setFocusMinutes(savedMinutes);
      setFocusRemaining(Math.max(0, savedRemaining));
      setFocusRunning(Boolean(parsed?.running) && savedRemaining > 0);
      setFocusCompletedToday(savedDate === today ? savedCompleted : 0);
    } catch {
      // Ignore invalid local cache.
    }
  }, []);

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    const payload = {
      minutes: focusMinutes,
      remaining: focusRemaining,
      running: focusRunning,
      completedToday: focusCompletedToday,
      date: today,
    };
    try {
      localStorage.setItem(FOCUS_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage failures.
    }
  }, [focusMinutes, focusRemaining, focusRunning, focusCompletedToday]);

  useEffect(() => {
    if (!focusRunning) return undefined;
    const timer = setInterval(() => {
      setFocusRemaining((previous) => {
        if (previous <= 1) {
          setFocusRunning(false);
          setFocusCompletedToday((count) => count + 1);
          return focusMinutes * 60;
        }
        return previous - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [focusMinutes, focusRunning]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user?.id) return;
        const [progressResult, summaryResult] = await Promise.allSettled([
          axios.get(`/api/stats/progress/${user.id}`),
          axios.get(`/api/stats/summary/${user.id}`),
        ]);
        const placementResult = await axios.get("/api/users/placement-mode").catch(() => null);

        const progressData =
          progressResult.status === "fulfilled" ? progressResult.value.data : null;
        const summaryData =
          summaryResult.status === "fulfilled" ? summaryResult.value.data : null;

        if (progressData) {
          const rawWeeklyCurrent = Array.isArray(progressData?.weeklyXpCurrent)
            ? progressData.weeklyXpCurrent
            : Array.isArray(progressData?.weeklyXp)
            ? progressData.weeklyXp
            : [0, 0, 0, 0, 0, 0, 0];
          const rawWeeklyLast = Array.isArray(progressData?.weeklyXpLast)
            ? progressData.weeklyXpLast
            : [0, 0, 0, 0, 0, 0, 0];
          const toMondayOrder = (rawWeekly) =>
            rawWeekly.length === 7
              ? [rawWeekly[1], rawWeekly[2], rawWeekly[3], rawWeekly[4], rawWeekly[5], rawWeekly[6], rawWeekly[0]]
              : [0, 0, 0, 0, 0, 0, 0];
          setStats((prev) => ({
            ...prev,
            problemsSolved: progressData?.solved || 0,
            streak: progressData?.streak || 0,
            xp: progressData?.xp || 0,
          }));
          setWeeklyXp(toMondayOrder(rawWeeklyCurrent));
          setWeeklyXpLast(toMondayOrder(rawWeeklyLast));
        }

        if (summaryData) {
          setStats((prev) => ({
            ...prev,
            streak: normalizeLoginStreak(summaryData?.login),
            xp: summaryData?.ranking?.totalPoints ?? prev.xp,
            testsPassed: summaryData?.testsPassedTotal || 0,
            testsPassedUnique: summaryData?.testsPassedUnique || 0,
          }));
          setSummary(summaryData);
          setGoalInput(String(summaryData?.weeklyGoal?.target || 5));
        }

        const placementMode = placementResult?.data?.placementMode;
        if (placementMode) {
          const score = Number(placementMode.readinessScore) || 0;
          setInterviewReadiness({
            score,
            level: placementMode.readinessLabel || (score >= 85 ? "Interview Ready" : score >= 70 ? "Strong" : score >= 55 ? "Building" : "Needs Focus"),
            hint: score >= 85
              ? "Keep momentum with mock interviews and real applications."
              : score >= 70
              ? "You are close. Focus on weak areas and timed practice."
              : score >= 55
              ? "Good base. Increase consistency and problem volume this week."
              : "Start with daily tasks below. Small daily progress will raise this score.",
          });
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchStats();
  }, []);

  const formatDateTime = (value) => {
    if (!value) return "—";
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return "—";
    return new Intl.DateTimeFormat(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(date);
  };

  const saveWeeklyGoal = async () => {
    try {
      setGoalMessage("");
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user?.id) return;
      const target = Number(goalInput);
      if (!Number.isFinite(target) || target < 1 || target > 50) {
        setGoalMessage("Goal must be between 1 and 50.");
        return;
      }
      const res = await axios.post(`/api/stats/weekly-goal/${user.id}`, { target });
      setSummary((prev) => ({
        ...prev,
        weeklyGoal: res.data?.weeklyGoal || prev.weeklyGoal,
      }));
      setGoalMessage("Weekly goal updated.");
    } catch (err) {
      console.error(err);
      setGoalMessage("Unable to save goal right now.");
    }
  };

  const applySmartGoal = async () => {
    const target = smartWeeklyGoal.recommended;
    setGoalInput(String(target));
    try {
      setGoalMessage("");
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user?.id) return;
      const res = await axios.post(`/api/stats/weekly-goal/${user.id}`, { target });
      setSummary((prev) => ({
        ...prev,
        weeklyGoal: res.data?.weeklyGoal || prev.weeklyGoal,
      }));
      setGoalMessage(`Applied smart goal: ${target}.`);
    } catch (err) {
      console.error(err);
      setGoalMessage("Unable to apply recommendation right now.");
    }
  };

  const exportProgress = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user?.id) return;
      const summaryRes = await axios.get(`/api/stats/summary/${user.id}`);
      const progressRes = await axios.get(`/api/stats/progress/${user.id}`);
      const summaryData = summaryRes.data || {};
      const progressData = progressRes.data || {};

      const rows = [];
      rows.push(["Metric", "Value"]);
      rows.push(["Problems Solved", progressData.solved || 0]);
      rows.push(["Tests Passed (Submissions)", summaryData.testsPassedTotal || 0]);
      rows.push(["Tests Passed (Unique Problems)", summaryData.testsPassedUnique || 0]);
      rows.push(["Login Streak", summaryData.login?.streak || 0]);
      rows.push(["Ranking Points", summaryData.ranking?.totalPoints || 0]);
      rows.push(["Weekly Goal Target", summaryData.weeklyGoal?.target || 5]);
      rows.push(["Weekly Goal Solved", summaryData.weeklyGoal?.solved || 0]);

      rows.push([]);
      rows.push(["Solved Problems"]);
      (summaryData.solvedProblems || []).forEach((p) => {
        rows.push([p.problemTitle, p.problemSlug, p.difficulty, p.submittedAt]);
      });

      rows.push([]);
      rows.push(["Passed Submissions"]);
      (summaryData.passedSubmissions || []).forEach((p) => {
        rows.push([p.problemTitle, p.problemSlug, `${p.passedCount}/${p.totalCount}`, p.createdAt]);
      });

      const csv = rows
        .map((r) => r.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","))
        .join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "skillsprint-progress.csv";
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
    }
  };

  const useStreakSave = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user?.id) return;
      const res = await axios.post(`/api/stats/streak-save/${user.id}`);
      setSummary((prev) => ({
        ...prev,
        streakSave: {
          ...prev.streakSave,
          available: res.data?.streakSaves ?? prev.streakSave.available,
        },
      }));
    } catch (err) {
      console.error(err);
    }
  };

  const selectFocusDuration = (minutes) => {
    if (focusRunning) return;
    const safeMinutes = Math.max(5, Math.min(120, Number(minutes) || FOCUS_DEFAULT_MINUTES));
    setFocusMinutes(safeMinutes);
    setFocusRemaining(safeMinutes * 60);
  };

  const toggleFocus = () => {
    if (focusRemaining <= 0) {
      setFocusRemaining(focusMinutes * 60);
    }
    setFocusRunning((previous) => !previous);
  };

  const resetFocus = () => {
    setFocusRunning(false);
    setFocusRemaining(focusMinutes * 60);
  };

  const claimMission = async (missionId) => {
    const mission = dailyMissions.find((item) => item.id === missionId);
    if (!mission || !mission.completed) return;
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user?.id) return;
      const res = await axios.post(`/api/stats/missions/${user.id}/claim`, { missionId });
      setSummary((prev) => ({
        ...prev,
        missions: res.data?.missions || prev.missions,
      }));
      setStats((prev) => ({
        ...prev,
        xp: res.data?.xp ?? prev.xp,
      }));
    } catch (err) {
      console.error(err);
    }
  };

  const openSubmissionReview = async (slug) => {
    setReviewLoading(true);
    setReviewError("");
    setReviewSubmission(null);
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user?.id) {
        setReviewError("Please login again to view submissions.");
        return;
      }
      const res = await axios.get(
        `/api/submissions/${user.id}?type=submit&slug=${slug}&limit=1`
      );
      const item = res.data?.submissions?.[0] || null;
      if (!item) {
        setReviewError("No submission found for this problem.");
        return;
      }
      setReviewSubmission(item);
    } catch (err) {
      setReviewError(err.response?.data?.error || "Failed to load submission.");
    } finally {
      setReviewLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-hero">
        <div className="hero-content">
          <h1>Welcome to SkillSprint 🚀</h1>
          <p>Master skills, ace interviews, land your dream job</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card" onClick={() => setActivePanel("problems")}>
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>{stats.problemsSolved}</h3>
            <p>Problems Solved</p>
          </div>
        </div>
        <div className="stat-card" onClick={() => setActivePanel("tests")}>
          <div className="stat-icon">🧪</div>
          <div className="stat-info">
            <h3>{stats.testsPassed}</h3>
            <p>
              Tests Passed • {stats.testsPassedUnique} {stats.testsPassedUnique === 1 ? "problem" : "problems"}
            </p>
          </div>
        </div>
        <div className="stat-card" onClick={() => setActivePanel("streak")}>
          <div className="stat-icon">🔥</div>
          <div className="stat-info">
            <h3>{stats.streak}</h3>
            <p>Day Streak</p>
          </div>
        </div>
        <div className="stat-card" onClick={() => setActivePanel("ranking")}>
          <div className="stat-icon">🏆</div>
          <div className="stat-info">
            <h3>{stats.xp}</h3>
            <p>Ranking Points</p>
          </div>
        </div>
        <div className="stat-card" onClick={() => setActivePanel("attempts")}>
          <div className="stat-icon">🎯</div>
          <div className="stat-info">
            <h3>{summary.attempts?.total || 0}</h3>
            <p>Problem Attempts</p>
          </div>
        </div>
      </div>

      {streakRisk && (
        <div className="streak-risk-card">
          <div>
            <h3>Streak At Risk</h3>
            <p>
              You last logged in {streakRisk.diffDays} day{streakRisk.diffDays === 1 ? "" : "s"} ago.
              Current streak: <strong>{streakRisk.streak}</strong>.
            </p>
            <p className="modal-sub">
              Streak saves available: {streakRisk.saves}
            </p>
          </div>
          <button
            className="action-btn"
            type="button"
            onClick={() => setActivePanel("streak-save")}
          >
            Protect Streak
          </button>
        </div>
      )}

      <div className="focus-card">
        <div>
          <h3>Focus Session</h3>
          <p className="focus-time">{focusClock}</p>
          <p className="modal-sub">
            Completed today: {focusCompletedToday} session{focusCompletedToday === 1 ? "" : "s"}
          </p>
        </div>
        <div className="focus-controls">
          <div className="focus-presets">
            {[25, 45, 60].map((minutes) => (
              <button
                key={minutes}
                type="button"
                className={focusMinutes === minutes ? "active" : ""}
                onClick={() => selectFocusDuration(minutes)}
                disabled={focusRunning}
              >
                {minutes}m
              </button>
            ))}
          </div>
          <div className="focus-actions">
            <button type="button" className="action-btn" onClick={toggleFocus}>
              {focusRunning ? "Pause" : "Start"}
            </button>
            <button type="button" className="ghost-btn" onClick={resetFocus}>
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="dashboard-signal-grid">
        <div className="signal-card">
          <h3>Weekly Goal Health</h3>
          <p className="signal-score">
            {summary.weeklyGoal?.solved || 0}/{summary.weeklyGoal?.target || 5}
          </p>
          <div className="readiness-bar" aria-hidden="true">
            <div
              className="readiness-fill"
              style={{
                width: `${Math.min(
                  100,
                  Math.round(
                    ((summary.weeklyGoal?.solved || 0) /
                      Math.max(1, summary.weeklyGoal?.target || 5)) * 100
                  )
                )}%`,
              }}
            ></div>
          </div>
          <p className="modal-sub">
            Status:{" "}
            {(() => {
              const solved = summary.weeklyGoal?.solved || 0;
              const target = summary.weeklyGoal?.target || 5;
              const today = new Date();
              const day = (today.getUTCDay() + 6) % 7; // Monday=0
              const daysLeft = Math.max(0, 6 - day);
              const remaining = Math.max(0, target - solved);
              const requiredPerDay = daysLeft ? Math.ceil(remaining / daysLeft) : remaining;
              if (solved >= target) return "Ahead";
              if (requiredPerDay <= 1) return "On Track";
              return "Behind";
            })()}
          </p>
          <div className="readiness-breakdown">
            <div className="readiness-row">
              <span>Solved this week</span>
              <strong>{summary.weeklyGoal?.solved || 0}</strong>
            </div>
            <div className="readiness-row">
              <span>Target</span>
              <strong>{summary.weeklyGoal?.target || 5}</strong>
            </div>
            <div className="readiness-row">
              <span>Needed per day</span>
              <strong>
                {(() => {
                  const solved = summary.weeklyGoal?.solved || 0;
                  const target = summary.weeklyGoal?.target || 5;
                  const today = new Date();
                  const day = (today.getUTCDay() + 6) % 7;
                  const daysLeft = Math.max(0, 6 - day);
                  const remaining = Math.max(0, target - solved);
                  return daysLeft ? Math.ceil(remaining / daysLeft) : remaining;
                })()}
              </strong>
            </div>
          </div>
        </div>
        <div className="signal-card">
          <h3>Daily XP Missions</h3>
          <p className="signal-score">+{dailyBonusXp} XP</p>
          <div className="mission-list">
            {dailyMissions.map((mission) => {
              const claimed = (summary.missions?.claimedToday || []).includes(mission.id);
              return (
                <div className="mission-row" key={mission.id}>
                  <div>
                    <strong>{mission.label}</strong>
                    <span className="modal-sub">
                      {mission.progress} • Reward {mission.reward} XP
                    </span>
                  </div>
                  <button
                    type="button"
                    className={claimed ? "ghost-btn" : "action-btn"}
                    disabled={!mission.completed || claimed}
                    onClick={() => claimMission(mission.id)}
                  >
                    {claimed ? "Claimed" : mission.completed ? "Claim" : "Locked"}
                  </button>
                </div>
              );
            })}
          </div>
          <p className="mission-note">XP is added when you click Claim.</p>
        </div>
      </div>

      <section className="placement-card placement-summary">
        <div className="placement-summary-main">
          <h3>Interview Readiness</h3>
          <p className="placement-score">{interviewReadiness.score}/100</p>
          <p className="placement-meta">
            Level: <strong>{readinessGuide.level}</strong>
          </p>
          <div className="placement-meter" aria-hidden="true">
            <div
              className="placement-meter-fill"
              style={{ width: `${Math.max(0, Math.min(100, interviewReadiness.score || 0))}%` }}
            />
          </div>
          <p className="placement-meta">{readinessGuide.hint}</p>
          <p className="placement-meta">
            Score bands: 0-54 Needs Focus, 55-69 Building, 70-84 Strong, 85-100 Interview Ready
          </p>
        </div>
        <Link type="button" className="placement-btn" to="/placement-mode">
          Recalculate Score
        </Link>
      </section>

      <div className="heatmap-card">
        <div className="heatmap-head">
          <h3>Weekly Heatmap (Last 30 Days)</h3>
          <button type="button" className="action-btn" onClick={() => setActivePanel("revision")}>
            Open Revision Queue
          </button>
        </div>
        <div className="heatmap-grid">
          {heatmapData.map((item) => {
            const level = item.count >= 4 ? "lvl-4" : item.count === 3 ? "lvl-3" : item.count === 2 ? "lvl-2" : item.count === 1 ? "lvl-1" : "lvl-0";
            return (
              <div key={item.key} className={`heatmap-cell ${level}`} title={`${item.label}: ${item.count} solved`}>
                <span>{item.count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {activePanel && (
        <div className="dashboard-modal" onClick={() => setActivePanel("")}>
          <div className="dashboard-modal-card" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setActivePanel("")}>
              Close
            </button>

            {activePanel === "tests" && (
              <div className="modal-section">
                <h3>Passed Submissions</h3>
                {passedSubmissionsList.length === 0 && (
                  <p className="modal-muted">No passed submissions yet.</p>
                )}
                {passedSubmissionsList.map((item) => (
                  <div className="modal-row" key={`${item.problemSlug}-${item.createdAt}`}>
                    <div>
                      <strong>{item.problemTitle}</strong>
                      <span className="modal-sub">Passed</span>
                    </div>
                    <div className="modal-actions">
                      <span>{formatDateTime(item.createdAt)}</span>
                      <button
                        type="button"
                        className="ghost-btn"
                        onClick={() => openSubmissionReview(item.problemSlug)}
                      >
                        Review
                      </button>
                    </div>
                  </div>
                ))}
                <div className="review-panel">
                  {reviewLoading && <p className="modal-muted">Loading submission...</p>}
                  {reviewError && <p className="modal-muted">{reviewError}</p>}
                  {reviewSubmission && (
                    <>
                      <div className="review-header">
                        <div>
                          <strong>{reviewSubmission.problemTitle}</strong>
                          <span className="modal-sub">
                            {reviewSubmission.language?.toUpperCase()} •{" "}
                            {formatDateTime(reviewSubmission.createdAt)}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="ghost-btn"
                          onClick={() => setReviewSubmission(null)}
                        >
                          Close
                        </button>
                      </div>
                      <pre className="review-code">
                        {reviewSubmission.source || "No code saved."}
                      </pre>
                    </>
                  )}
                </div>
              </div>
            )}

            {activePanel === "problems" && (
              <div className="modal-section">
                <h3>Solved Problems</h3>
                {summary.solvedProblems.length === 0 && (
                  <p className="modal-muted">No solved problems yet.</p>
                )}
                {summary.solvedProblems.map((item) => (
                  <div className="modal-row" key={item.problemSlug}>
                    <div>
                      <strong>{item.problemTitle}</strong>
                      <span className="modal-sub">
                        {item.difficulty} • {item.problemSlug}
                      </span>
                    </div>
                    <span>{formatDateTime(item.submittedAt)}</span>
                  </div>
                ))}
              </div>
            )}

            {activePanel === "streak" && (
              <div className="modal-section">
                <h3>Login Streak</h3>
                <p className="modal-muted">
                  Current streak: <strong>{normalizeLoginStreak(summary.login)}</strong>
                </p>
                <p className="modal-muted">
                  Last login: <strong>{formatDateTime(summary.login?.lastLoginAt)}</strong>
                </p>
                <p className="modal-muted">
                  Log in on consecutive days to increase your streak.
                </p>
              </div>
            )}

            {activePanel === "ranking" && (
              <div className="modal-section">
                <h3>Ranking Points Breakdown</h3>
                <p className="modal-muted">
                  Total points: <strong>{summary.ranking?.totalPoints || 0}</strong>
                </p>
                {summary.ranking?.problems?.length === 0 && (
                  <p className="modal-muted">No ranking points yet.</p>
                )}
                {summary.ranking?.problems?.map((item) => (
                  <div className="modal-row" key={item.problemSlug}>
                    <div>
                      <strong>{item.problemTitle}</strong>
                      <span className="modal-sub">
                        {item.difficulty} • {item.points} pts
                      </span>
                    </div>
                    <span>{formatDateTime(item.submittedAt)}</span>
                  </div>
                ))}
              </div>
            )}

            {activePanel === "xp" && (
              <div className="modal-section">
                <h3>XP Breakdown</h3>
                <p className="modal-muted">
                  Total XP: <strong>{summary.ranking?.totalPoints || 0}</strong>
                </p>
                {summary.ranking?.problems?.length === 0 && (
                  <p className="modal-muted">No XP events yet.</p>
                )}
                {summary.ranking?.problems?.map((item) => (
                  <div className="modal-row" key={item.problemSlug}>
                    <div>
                      <strong>{item.problemTitle}</strong>
                      <span className="modal-sub">
                        {item.difficulty} • {item.points} XP
                      </span>
                    </div>
                    <span>{formatDateTime(item.submittedAt)}</span>
                  </div>
                ))}
              </div>
            )}

            {activePanel === "goal" && (
              <div className="modal-section">
                <h3>Weekly Goal</h3>
                <p className="modal-muted">
                  Solved this week: <strong>{summary.weeklyGoal?.solved || 0}</strong> /{" "}
                  <strong>{summary.weeklyGoal?.target || 5}</strong>
                </p>
                <div className="goal-recommendation">
                  <div>
                    <strong>Smart recommendation: {smartWeeklyGoal.recommended}</strong>
                    <span className="modal-sub">
                      Pace projection: {smartWeeklyGoal.projectedSolvedByPace} solves • XP projection: {smartWeeklyGoal.projectedSolvedByXp} solves
                    </span>
                    <span className="modal-sub">
                      Avg XP/solve estimate: {smartWeeklyGoal.avgXpPerSolve} •{" "}
                      {smartWeeklyGoal.delta >= 0
                        ? `+${smartWeeklyGoal.delta}`
                        : smartWeeklyGoal.delta} vs current target
                    </span>
                  </div>
                  <button type="button" className="action-btn" onClick={applySmartGoal}>
                    Apply Recommendation
                  </button>
                </div>
                <div className="modal-row">
                  <div>
                    <strong>Set weekly target</strong>
                    <span className="modal-sub">Choose a goal between 1 and 50.</span>
                  </div>
                  <div className="goal-input">
                    <input
                      value={goalInput}
                      onChange={(e) => setGoalInput(e.target.value)}
                    />
                    <button type="button" onClick={saveWeeklyGoal}>
                      Save
                    </button>
                  </div>
                </div>
                {goalMessage && <p className="modal-muted">{goalMessage}</p>}
              </div>
            )}

            {activePanel === "streak-save" && (
              <div className="modal-section">
                <h3>Streak Protection</h3>
                <p className="modal-muted">
                  Saves available: <strong>{summary.streakSave?.available || 0}</strong>
                </p>
                <p className="modal-muted">
                  Last used: <strong>{formatDateTime(summary.streakSave?.lastUsedAt)}</strong>
                </p>
                <button type="button" className="action-btn" onClick={useStreakSave}>
                  Use Streak Save
                </button>
              </div>
            )}

            {activePanel === "weakness" && (
              <div className="modal-section">
                <h3>Topic Weakness Report</h3>
                {topicWeakness.length === 0 && (
                  <p className="modal-muted">No topic data yet.</p>
                )}
                {topicWeakness.map((item) => (
                  <div className="modal-row" key={item.topic}>
                    <div>
                      <strong>{item.topic}</strong>
                      <span className="modal-sub">
                        Attempted: {item.attempted} • Solved: {item.solved}
                      </span>
                    </div>
                    <span>{item.accuracy}%</span>
                  </div>
                ))}
              </div>
            )}

            {activePanel === "revision" && (
              <div className="modal-section">
                <h3>Smart Revision Queue</h3>
                {smartRevisionQueue.length === 0 && (
                  <p className="modal-muted">No revision suggestions yet. Solve more problems to unlock tailored picks.</p>
                )}
                {smartRevisionQueue.map((item) => (
                  <div className="modal-row" key={item.slug}>
                    <div>
                      <strong>{item.title}</strong>
                      <span className="modal-sub">
                        {item.difficulty} • {(item.topics || []).slice(0, 3).join(", ")}
                      </span>
                    </div>
                    <Link className="action-btn" to={`/mock-tests/${item.slug}`} onClick={() => setActivePanel("")}>
                      Start
                    </Link>
                  </div>
                ))}
              </div>
            )}

            {activePanel === "badges" && (
              <div className="modal-section">
                <h3>Achievements</h3>
                {(summary.badges || []).length === 0 && (
                  <p className="modal-muted">No badges yet.</p>
                )}
                {(summary.badges || []).map((badge) => (
                  <div className="modal-row" key={badge.id}>
                    <div>
                      <strong>{badge.label}</strong>
                      <span className="modal-sub">{badge.description}</span>
                    </div>
                    <span>{badge.earned ? "🏅 Earned" : "⌛ In progress"}</span>
                  </div>
                ))}
              </div>
            )}

            {activePanel === "attempts" && (
              <div className="modal-section">
                <h3>Problem Attempts</h3>
                <p className="modal-muted">
                  Total attempts: <strong>{summary.attempts?.total || 0}</strong>
                </p>
                {summary.attempts?.problems?.length === 0 && (
                  <p className="modal-muted">No submissions yet.</p>
                )}
                {summary.attempts?.problems?.map((item) => (
                  <div className="modal-row" key={item.problemSlug}>
                    <div>
                      <strong>{item.problemTitle}</strong>
                      <span className="modal-sub">
                        {item.problemSlug} • Attempts: {item.total}
                      </span>
                    </div>
                    <span>
                      ✅ {item.passed} / ❌ {item.failed}
                    </span>
                    <button
                      type="button"
                      className="ghost-btn"
                      onClick={async () => {
                        try {
                          const user = JSON.parse(localStorage.getItem("user"));
                          if (!user?.id) return;
                          await axios.post(`/api/stats/attempts/${user.id}/reset`, { slug: item.problemSlug });
                          const summaryRes = await axios.get(`/api/stats/summary/${user.id}`);
                          setSummary(summaryRes.data || summary);
                        } catch (err) {
                          console.error(err);
                        }
                      }}
                    >
                      Reset Attempts
                    </button>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>
      )}

      <div className="dashboard-actions">
        <button
          className="action-btn"
          type="button"
          aria-expanded={showMoreActions}
          onClick={() => setShowMoreActions((prev) => !prev)}
        >
          {showMoreActions ? "View Less" : "View More"}
        </button>
        <div
          className={`dashboard-more-actions ${showMoreActions ? "expanded" : "collapsed"}`}
          aria-hidden={!showMoreActions}
        >
          <Link className="action-btn" to="/solved-problems" onClick={closeMoreActions}>
            Finished Problems
          </Link>
          <Link className="action-btn" to="/mistakes" onClick={closeMoreActions}>
            Mistakes Review
          </Link>
          <Link className="action-btn" to="/mock-interview" onClick={closeMoreActions}>
            Mock Interview
          </Link>
          {lastAttemptSlug && (
            <Link className="action-btn" to={`/mock-tests/${lastAttemptSlug}`} onClick={closeMoreActions}>
              Resume Last Attempt
            </Link>
          )}
          <button
            className="action-btn"
            type="button"
            onClick={() => {
              setActivePanel("goal");
              closeMoreActions();
            }}
          >
            Weekly Goal
          </button>
          <button
            className="action-btn"
            type="button"
            onClick={() => {
              setActivePanel("xp");
              closeMoreActions();
            }}
          >
            XP Breakdown
          </button>
          <button
            className="action-btn"
            type="button"
            onClick={() => {
              setActivePanel("streak-save");
              closeMoreActions();
            }}
          >
            Streak Save
          </button>
          <button
            className="action-btn"
            type="button"
            onClick={() => {
              setActivePanel("weakness");
              closeMoreActions();
            }}
          >
            Topic Weakness
          </button>
          <button
            className="action-btn"
            type="button"
            onClick={() => {
              setActivePanel("revision");
              closeMoreActions();
            }}
          >
            Revision Queue
          </button>
          <button
            className="action-btn"
            type="button"
            onClick={() => {
              exportProgress();
              closeMoreActions();
            }}
          >
            Export Progress
          </button>
          <button
            className="action-btn"
            type="button"
            onClick={() => {
              setActivePanel("badges");
              closeMoreActions();
            }}
          >
            Achievements
          </button>
        </div>
      </div>

      {dailyChallenge && (
        <div className="daily-card">
          <div>
            <h3>Daily Challenge</h3>
            <p>
              {dailyChallenge.title} • {dailyChallenge.difficulty}
            </p>
            <p className="daily-meta">
              Streak: <strong>{summary.dailyChallenge?.streak || 0}</strong>
            </p>
          </div>
          <Link className="action-btn" to={`/mock-tests/${dailyChallenge.slug}`}>
            Start Challenge
          </Link>
        </div>
      )}

      <div className="features-section">
        <h2>Popular Features</h2>
        <div className="features-grid">
          <Link to="/study-planner" className="feature-card feature-1">
            <div className="feature-icon">🧠</div>
            <h3>AI Domain-Based Study Planner</h3>
            <p>Answers a few questions and builds your problem-solving plan</p>
            <div className="feature-arrow">→</div>
          </Link>
          <Link to="/leaderboard" className="feature-card feature-2">
            <div className="feature-icon">🏆</div>
            <h3>Leaderboard</h3>
            <p>Compete with top performers</p>
            <div className="feature-arrow">→</div>
          </Link>
          <Link to="/mock-tests" className="feature-card feature-3">
            <div className="feature-icon">💻</div>
            <h3>Mock Tests</h3>
            <p>Practice real interview questions in sandbox mode</p>
            <div className="feature-arrow">→</div>
          </Link>
          <Link to="/skill-progress" className="feature-card feature-4">
            <div className="feature-icon">📈</div>
            <h3>Skill Progress</h3>
            <p>Track your improvement</p>
            <div className="feature-arrow">→</div>
          </Link>
          <Link to="/resume-analyzer" className="feature-card feature-2">
            <div className="feature-icon">📄</div>
            <h3>RESUME ANALYZER</h3>
            <p>Generate coding problems and MCQs from your resume</p>
            <div className="feature-arrow">→</div>
          </Link>
          <Link to="/aptitude" className="feature-card feature-4">
            <div className="feature-icon">🧩</div>
            <h3>Aptitude Arena</h3>
            <p>Advanced, important, and highly asked interview aptitude questions</p>
            <div className="feature-arrow">→</div>
          </Link>
        </div>
      </div>

      <div className="progress-section">
        <h2>Your Progress This Week</h2>
        <div className="progress-wrap">
          <div className="weekly-panel">
            <div className="weekly-panel-head">
              <h3>Weekly XP</h3>
              <select
                value={weeklyXpView}
                onChange={(e) => setWeeklyXpView(e.target.value)}
                aria-label="Select week range"
              >
                <option value="current">This Week</option>
                <option value="last">Last Week</option>
              </select>
            </div>
            <div className="weekly-bars">
              {(weeklyXpView === "last" ? weeklyXpLast : weeklyXp).map((value, index) => {
                const label = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index];
                const chartData = weeklyXpView === "last" ? weeklyXpLast : weeklyXp;
                const max = Math.max(...chartData, 1);
                const height = value > 0 ? Math.max(8, Math.round((value / max) * 100)) : 0;
                return (
                  <div className="weekly-bar" key={label}>
                    <div className="weekly-track">
                      <div className="weekly-fill" style={{ height: `${height}%` }}></div>
                    </div>
                    <span className="weekly-label">{label}</span>
                    <span className="weekly-value">{value}</span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}



