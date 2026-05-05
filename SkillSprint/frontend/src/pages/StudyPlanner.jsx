import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";
import "../styles/studyplanner.css";
import mockProblems from "../data/leetcodeProblems.meta";

const DOMAINS = ["DSA", "Web Dev", "Java", "Python", "ML"];
const LEVELS = ["Beginner", "Intermediate", "Advanced"];
const TIMES = ["30 min", "1 hr", "2 hrs"];
const GOALS = ["Placements", "Internship", "Basics", "Interview"];

const domainPlans = {
  "Web Dev": [
    { range: "Day 1–3", title: "HTML & CSS Basics", problems: 6 },
    { range: "Day 4–6", title: "JavaScript Fundamentals", problems: 8 },
    { range: "Day 7", title: "Revision + Mini Test", problems: 2 },
    { range: "Day 8–11", title: "DOM + Events", problems: 10 },
    { range: "Day 12–14", title: "Project Practice", problems: 4 },
  ],
  DSA: [
    { range: "Day 1–3", title: "Arrays + Strings", problems: 8 },
    { range: "Day 4–6", title: "Two Pointers + Sliding Window", problems: 8 },
    { range: "Day 7", title: "Revision + Mini Test", problems: 2 },
    { range: "Day 8–11", title: "Stacks + Queues", problems: 10 },
    { range: "Day 12–14", title: "Recursion + Backtracking", problems: 6 },
  ],
  Java: [
    { range: "Day 1–3", title: "OOP Basics + Syntax", problems: 6 },
    { range: "Day 4–6", title: "Collections + Streams", problems: 8 },
    { range: "Day 7", title: "Revision + Mini Test", problems: 2 },
    { range: "Day 8–11", title: "DSA in Java", problems: 10 },
    { range: "Day 12–14", title: "Mini Project", problems: 4 },
  ],
  Python: [
    { range: "Day 1–3", title: "Syntax + Data Types", problems: 6 },
    { range: "Day 4–6", title: "Functions + OOP", problems: 8 },
    { range: "Day 7", title: "Revision + Mini Test", problems: 2 },
    { range: "Day 8–11", title: "DSA in Python", problems: 10 },
    { range: "Day 12–14", title: "Automation Practice", problems: 4 },
  ],
  ML: [
    { range: "Day 1–3", title: "Math + Python Refresh", problems: 6 },
    { range: "Day 4–6", title: "Data Prep + EDA", problems: 8 },
    { range: "Day 7", title: "Revision + Mini Test", problems: 2 },
    { range: "Day 8–11", title: "Core Algorithms", problems: 8 },
    { range: "Day 12–14", title: "Model Tuning", problems: 4 },
  ],
};

const levelTasks = {
  Beginner: [
    "Solve 3 basics problems",
    "Revise fundamentals (20 min)",
    "Attempt 1 mini quiz",
  ],
  Intermediate: [
    "Solve 4 mixed problems",
    "Revise weak topic (20 min)",
    "Attempt 1 timed set",
  ],
  Advanced: [
    "Solve 5 challenge problems",
    "Revise patterns (20 min)",
    "Attempt 1 mock test",
  ],
};

const getProblemPool = (domain) => {
  if (domain === "Web Dev") {
    return mockProblems.slice(0, 10);
  }
  if (domain === "Java") {
    return mockProblems;
  }
  if (domain === "Python") {
    return mockProblems;
  }
  if (domain === "ML") {
    return mockProblems.filter((p) => p.topics.includes("dp") || p.topics.includes("graphs"));
  }
  return mockProblems;
};

const buildPlanDays = (domain, level) => {
  const plan = domainPlans[domain] || domainPlans.DSA;
  const problemPool = getProblemPool(domain);
  const totalProblems = plan.reduce((sum, item) => sum + item.problems, 0);
  const problems = problemPool.slice(0, totalProblems);

  const perDay = Math.max(1, Math.ceil(totalProblems / 14));
  const tasks = levelTasks[level] || levelTasks.Beginner;
  const days = [];

  for (let i = 0; i < 14; i += 1) {
    const start = i * perDay;
    const dayProblems = problems.slice(start, start + perDay).map((p) => ({
      slug: p.slug,
      title: p.title,
      difficulty: p.difficulty,
      completed: false,
    }));

    days.push({
      day: i + 1,
      title: `Day ${i + 1}`,
      problems: dayProblems,
      tasks: tasks.map((text) => ({ text, completed: false })),
    });
  }

  return days;
};

const getAiPrompt = ({ domain, level, time, goal, deadline }) => {
  return [
    `Domain: ${domain}`,
    `Level: ${level}`,
    `Daily time: ${time}`,
    `Goal: ${goal}`,
    deadline ? `Deadline: ${deadline}` : "No deadline",
  ].join("\n");
};

export default function StudyPlanner() {
  const [domain, setDomain] = useState("DSA");
  const [level, setLevel] = useState("Beginner");
  const [time, setTime] = useState("1 hr");
  const [goal, setGoal] = useState("Placements");
  const [deadline, setDeadline] = useState("");
  const [showPlan, setShowPlan] = useState(false);
  const [planner, setPlanner] = useState(null);
  const [error, setError] = useState("");
  const [_aiSummary, setAiSummary] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiBlocked, setAiBlocked] = useState(false);
  const [cooldownUntil, setCooldownUntil] = useState(0);

  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  }, []);

  const todayPlan = useMemo(() => {
    if (!planner?.days?.length) return null;
    const createdAt = planner.createdAt ? new Date(planner.createdAt) : new Date();
    const now = new Date();
    const diffMs = now.getTime() - createdAt.getTime();
    const dayOffset = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
    const index = Math.min(planner.days.length - 1, dayOffset);
    return planner.days[index];
  }, [planner]);

  const todayProgress = useMemo(() => {
    if (!todayPlan) {
      return {
        totalProblems: 0,
        completedProblems: 0,
        totalTasks: 0,
        completedTasks: 0,
        totalItems: 0,
        completedItems: 0,
        percent: 0,
      };
    }

    const totalProblems = todayPlan.problems.length;
    const completedProblems = todayPlan.problems.filter((item) => item.completed).length;
    const totalTasks = todayPlan.tasks.length;
    const completedTasks = todayPlan.tasks.filter((item) => item.completed).length;
    const totalItems = totalProblems + totalTasks;
    const completedItems = completedProblems + completedTasks;
    const percent = totalItems ? Math.round((completedItems / totalItems) * 100) : 0;

    return {
      totalProblems,
      completedProblems,
      totalTasks,
      completedTasks,
      totalItems,
      completedItems,
      percent,
    };
  }, [todayPlan]);

  useEffect(() => {
    const loadPlanner = async () => {
      if (!user?.id) return;
      try {
        const res = await axios.get(`/api/stats/planner/${user.id}`);
        if (res.data?.planner?.days?.length) {
          setPlanner(res.data.planner);
          setDomain(res.data.planner.domain || "DSA");
          setLevel(res.data.planner.level || "Beginner");
          setTime(res.data.planner.time || "1 hr");
          setGoal(res.data.planner.goal || "Placements");
          setDeadline(res.data.planner.deadline || "");
          setAiSummary(res.data.planner.aiSummary || "");
          setShowPlan(true);
        }
      } catch (err) {
        setError(err.response?.data?.error || "Failed to load planner");
      }
    };

    loadPlanner();
  }, [user?.id]);

  const handleGenerate = async () => {
    if (cooldownUntil && Date.now() < cooldownUntil) return;
    setError("");
    const basePlan = {
      domain,
      level,
      time,
      goal,
      deadline,
      days: buildPlanDays(domain, level),
    };

    setPlanner(basePlan);
    setShowPlan(true);

    let aiText = "";
    if (!aiBlocked) {
      setAiLoading(true);
      try {
        const res = await axios.post("/api/ai/planner", {
          goal: getAiPrompt(basePlan),
        });
        aiText = res.data?.reply || "";
        setAiSummary(aiText);
        setAiBlocked(false);
        localStorage.removeItem("aiBlocked");
        localStorage.removeItem("aiBannerDismissed");
      } catch (err) {
        const code = err.response?.data?.code || "";
        const message = err.response?.data?.error || "Failed to generate AI plan";
        if (code === "insufficient_quota") {
          setAiBlocked(true);
          localStorage.setItem("aiBlocked", "true");
          setAiSummary("AI unavailable (quota exceeded). Please try again later.");
        } else if (err.response?.status === 429) {
          setCooldownUntil(Date.now() + 10000);
          setError("Rate limit reached. Please wait 10 seconds and try again.");
        } else {
          setError(message);
        }
      } finally {
        setAiLoading(false);
      }
    } else {
      setAiSummary("AI unavailable (quota exceeded). Please try again later.");
    }

    if (!user?.id) return;
    try {
      await axios.post(`/api/stats/planner/${user.id}`, {
        planner: { ...basePlan, aiSummary: aiText },
      });
    } catch (err) {
      setError(err.response?.data?.error || "Failed to save planner");
    }
  };

  return (
    <div className="planner">
      <div className="planner-hero">
        <h2>AI Domain-Based Study Planner</h2>
        <p>Answer a few quick questions and get your personalized plan.</p>
      </div>

      <div className="planner-form">
        <div className="planner-field">
          <label>What do you want to learn?</label>
          <select value={domain} onChange={(e) => setDomain(e.target.value)}>
            {DOMAINS.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
        <div className="planner-field">
          <label>Your current level?</label>
          <select value={level} onChange={(e) => setLevel(e.target.value)}>
            {LEVELS.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
        <div className="planner-field">
          <label>Daily time available?</label>
          <select value={time} onChange={(e) => setTime(e.target.value)}>
            {TIMES.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
        <div className="planner-field">
          <label>Goal</label>
          <select value={goal} onChange={(e) => setGoal(e.target.value)}>
            {GOALS.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
        <div className="planner-field">
          <label>Deadline (optional)</label>
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </div>
        <button
          type="button"
          className="planner-btn"
          onClick={handleGenerate}
          disabled={aiLoading || (cooldownUntil && Date.now() < cooldownUntil)}
        >
          {aiLoading
            ? "Generating..."
            : cooldownUntil && Date.now() < cooldownUntil
            ? "Cooling Down..."
            : "Generate Plan"}
        </button>
      </div>

      {error && <p className="planner-error">{error}</p>}

      {showPlan && planner && (
        <div className="planner-results">
          <div className="plan-card">
            <h3>Your 14-Day Plan ({domain})</h3>
            <p className="plan-meta">
              Level: {level} • Time: {time} • Goal: {goal}
              {deadline ? ` • Deadline: ${deadline}` : ""}
            </p>
            <div className="plan-grid">
              {(domainPlans[domain] || domainPlans.DSA).map((item) => (
                <div className="plan-item" key={item.title}>
                  <span className="plan-range">{item.range}</span>
                  <h4>{item.title}</h4>
                  <p>{item.problems} problems</p>
                </div>
              ))}
            </div>
          </div>

          <div className="plan-card">
            <h3>Today’s Progress</h3>
            <p className="plan-meta">Track completion across today’s plan.</p>
            <div className="plan-grid">
              <div className="plan-item">
                <span className="plan-range">Problems</span>
                <h4>
                  {todayProgress.completedProblems}/{todayProgress.totalProblems}
                </h4>
                <p>Completed today</p>
              </div>
              <div className="plan-item">
                <span className="plan-range">Tasks</span>
                <h4>
                  {todayProgress.completedTasks}/{todayProgress.totalTasks}
                </h4>
                <p>Completed today</p>
              </div>
              <div className="plan-item">
                <span className="plan-range">Completion</span>
                <h4>{todayProgress.percent}%</h4>
                <p>Overall progress</p>
              </div>
            </div>
          </div>

          <div className="plan-card">
            <h3>Today’s Plan</h3>
            <p className="plan-meta">Complete tasks to earn XP and streaks.</p>
            <div className="plan-days">
              {todayPlan ? (
                <div className="day-card" key={`day-${todayPlan.day}`}>
                  <div className="day-head">
                    <h4>{todayPlan.title}</h4>
                    <span>{todayPlan.problems.length} problems</span>
                  </div>
                  <div className="day-section">
                    <p className="section-title">Problems</p>
                    {todayPlan.problems.map((problem, index) => (
                      <div className="task-row" key={`${problem.slug}-${index}`}>
                        <Link to={`/mock-tests/${problem.slug}`}>
                          {problem.title} ({problem.difficulty})
                        </Link>
                        <span className={problem.completed ? "done-label" : ""}>
                          {problem.completed ? "Completed" : "Pending"}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="day-section">
                    <p className="section-title">Tasks</p>
                    {todayPlan.tasks.map((task, index) => (
                      <div className="task-row" key={`${task.text}-${index}`}>
                        <span>{task.text}</span>
                        <span className={task.completed ? "done-label" : ""}>
                          {task.completed ? "Completed" : "Pending"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="planner-note">Generate a plan to see today’s tasks.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}




