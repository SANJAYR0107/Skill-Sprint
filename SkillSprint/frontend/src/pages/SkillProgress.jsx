import { useEffect, useState } from "react";
import axios from "../api/axios";
import "../styles/skillprogress.css";

export default function SkillProgress() {
  const [skills, setSkills] = useState([]);
  const [dailySolved, setDailySolved] = useState([]);
  const [weeklyXp, setWeeklyXp] = useState([]);
  const [totals, setTotals] = useState({
    attempted: 0,
    solved: 0,
    accuracy: 0,
    xp: 0,
    streak: 0,
  });
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user?.id) return;
        const res = await axios.get(`/api/stats/progress/${user.id}`);
        setSkills(res.data?.skills || []);
        setDailySolved(res.data?.dailySolved || []);
        setWeeklyXp(res.data?.weeklyXp || []);
        setTotals({
          attempted: res.data?.attempted || 0,
          solved: res.data?.solved || 0,
          accuracy: res.data?.accuracy || 0,
          xp: res.data?.xp || 0,
          streak: res.data?.streak || 0,
        });
      } catch (err) {
        setError(err.response?.data?.error || "Failed to load progress");
      }
    };
    fetchProgress();
  }, []);

  const weakSkills = [...skills]
    .sort((a, b) => (a.accuracy || 0) - (b.accuracy || 0))
    .slice(0, 3);

  const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const chartWidth = 360;
  const chartHeight = 120;

  const buildLinePoints = (values) => {
    if (!values.length) return "";
    const max = Math.max(...values, 1);
    const stepX = chartWidth / (values.length - 1 || 1);
    return values
      .map((value, index) => {
        const x = Math.round(stepX * index);
        const y = Math.round(chartHeight - (value / max) * chartHeight);
        return `${x},${y}`;
      })
      .join(" ");
  };

  const buildAreaPath = (values) => {
    if (!values.length) return "";
    const points = buildLinePoints(values);
    const endX = chartWidth;
    return `M0,${chartHeight} L ${points} L ${endX},${chartHeight} Z`;
  };

  return (
    <div className="skill-progress">
      <div className="progress-hero">
        <h2>Skill Progress</h2>
        <p>Track growth by skill, accuracy, and weekly momentum.</p>
      </div>

      {error && <p className="support-error">{error}</p>}

      <div className="analytics-grid">
        <div className="analytics-card">
          <h4>Total Solved</h4>
          <p>{totals.solved}</p>
          <span>{totals.attempted} attempted</span>
        </div>
        <div className="analytics-card">
          <h4>Accuracy</h4>
          <p>{totals.accuracy}%</p>
          <span>Across all skills</span>
        </div>
        <div className="analytics-card">
          <h4>XP</h4>
          <p>{totals.xp}</p>
          <span>Keep earning daily</span>
        </div>
        <div className="analytics-card">
          <h4>Streak</h4>
          <p>{totals.streak} days</p>
          <span>Maintain consistency</span>
        </div>
      </div>

      <div className="progress-grid">
        {skills.map((skill) => {
          const percent = skill.total ? Math.round((skill.solved / skill.total) * 100) : 0;
          return (
            <div className="progress-card" key={skill.name}>
              <div className="progress-card-head">
                <h3>{skill.name}</h3>
                <span className="level">{skill.level}</span>
              </div>
              <div className="progress-metrics">
                <p>Solved: {skill.solved} / {skill.total}</p>
                <p>Accuracy: {skill.accuracy}%</p>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${percent}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="weak-section">
        <h3>Weak Areas</h3>
        <p>Focus on these skills to boost your accuracy.</p>
        <div className="weak-grid">
          {weakSkills.map((skill) => (
            <div className="weak-card" key={skill.name}>
              <h4>{skill.name}</h4>
              <p>Accuracy: {skill.accuracy}%</p>
              <span>Try 3 focused problems today.</span>
            </div>
          ))}
          {weakSkills.length === 0 && (
            <div className="weak-card">
              <h4>No data yet</h4>
              <p>Start solving to see insights.</p>
            </div>
          )}
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h4>Problems Solved Per Day</h4>
          <div className="line-chart">
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} aria-hidden="true">
              <path
                className="line-area"
                d={buildAreaPath(dailySolved)}
              />
              <polyline
                className="line-stroke"
                points={buildLinePoints(dailySolved)}
              />
            </svg>
          </div>
          <div className="bar-chart">
            {dailySolved.map((value, index) => (
              <div className="bar" key={`daily-${index}`}>
                <div className="bar-fill" style={{ height: `${value * 12}px` }} />
                <span>{dayLabels[index] || `D${index + 1}`}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h4>XP Gained Per Day</h4>
          <div className="line-chart">
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} aria-hidden="true">
              <path
                className="line-area alt"
                d={buildAreaPath(weeklyXp)}
              />
              <polyline
                className="line-stroke alt"
                points={buildLinePoints(weeklyXp)}
              />
            </svg>
          </div>
          <div className="bar-chart">
            {weeklyXp.map((value, index) => (
              <div className="bar" key={`xp-${index}`}>
                <div className="bar-fill" style={{ height: `${value / 6}px` }} />
                <span>{dayLabels[index] || `D${index + 1}`}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
