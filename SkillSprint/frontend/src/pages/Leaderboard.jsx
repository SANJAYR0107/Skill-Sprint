import { useMemo, useState } from "react";
import "../styles/leaderboard.css";
import axios from "../api/axios";
import { useEffect } from "react";

const PERIODS = ["Daily", "Weekly", "Monthly"];
const SKILLS = ["All", "DSA", "Web", "Java", "Python"];

export default function Leaderboard() {
  const [period, setPeriod] = useState("Weekly");
  const [skill, setSkill] = useState("All");
  const [friendsOnly, setFriendsOnly] = useState(false);
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        setError("");
        const res = await axios.get("/api/stats/leaderboard", {
          params: { period, skill, friendsOnly },
        });
        setRows(res.data?.rows || []);
      } catch (err) {
        setError(err.response?.data?.error || "Failed to load leaderboard");
      }
    };
    fetchLeaderboard();
  }, [period, skill, friendsOnly]);

  const displayRows = useMemo(() => rows, [rows]);

  return (
    <div className="leaderboard">
      <div className="leaderboard-hero">
        <div>
          <h2>Leaderboard</h2>
          <p>Celebrate progress and stay motivated with friendly competition.</p>
        </div>
        <div className="leaderboard-period">
          {PERIODS.map((item) => (
            <button
              key={item}
              type="button"
              className={period === item ? "active" : ""}
              onClick={() => setPeriod(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="leaderboard-filters">
        <div className="filter-group">
          <label>Skill</label>
          <select value={skill} onChange={(e) => setSkill(e.target.value)}>
            {SKILLS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label>Friends Only</label>
          <button
            type="button"
            className={`toggle-btn ${friendsOnly ? "active" : ""}`}
            onClick={() => setFriendsOnly((prev) => !prev)}
          >
            {friendsOnly ? "On" : "Off"}
          </button>
        </div>
        <div className="filter-note">
          Showing {period.toLowerCase()} stats
        </div>
      </div>

      {error && <p className="support-error">{error}</p>}

      <div className="leaderboard-table">
        <div className="table-head">
          <span>Rank</span>
          <span>User</span>
          <span>XP</span>
          <span>Solved</span>
          <span>Streak</span>
        </div>
        {displayRows.map((row) => (
          <div className="table-row" key={`${row.user}-${row.rank}`}>
            <span className="rank">{row.rank}</span>
            <div className="user-cell">
              <div className="user-name">{row.user}</div>
              {row.badge && <span className="badge">{row.badge}</span>}
            </div>
            <span>{row.xp}</span>
            <span>{row.solved}</span>
            <span>{row.streak} ??</span>
          </div>
        ))}
      </div>
    </div>
  );
}
