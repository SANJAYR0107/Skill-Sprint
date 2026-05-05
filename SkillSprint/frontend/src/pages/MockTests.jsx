import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";
import "../styles/mocktests.css";
import mockProblems from "../data/leetcodeProblems.meta";
import {
  getAssignedVariant,
  getExperimentConfig,
  getExperimentPayload,
  trackExposure,
} from "../utils/experiments";

const TOPICS = [
  "arrays",
  "strings",
  "dp",
  "graphs",
  "bfs",
  "dfs",
  "greedy",
  "hash",
  "math",
];
const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"];
const STATUSES = ["All", "Solved", "Unsolved", "Attempted", "Unattempted"];

export default function MockTests() {
  const [selectedTopics, setSelectedTopics] = useState(new Set(TOPICS));
  const [difficulty, setDifficulty] = useState("All");
  const [status, setStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [solvedSet, setSolvedSet] = useState(new Set());
  const [attemptedSet, setAttemptedSet] = useState(new Set());
  const [adaptiveLoading, setAdaptiveLoading] = useState(false);
  const [adaptiveError, setAdaptiveError] = useState("");
  const [adaptiveRecommendations, setAdaptiveRecommendations] = useState([]);
  const [adaptiveRating, setAdaptiveRating] = useState(null);
  const [experimentVariant, setExperimentVariant] = useState("control");

  const toggleTopic = (topic) => {
    const next = new Set(selectedTopics);
    if (next.has(topic)) {
      next.delete(topic);
    } else {
      next.add(topic);
    }
    setSelectedTopics(next);
  };

  useEffect(() => {
    const loadProgress = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user?.id) return;
        const [progressRes, summaryRes] = await Promise.allSettled([
          axios.get(`/api/stats/progress/${user.id}`),
          axios.get(`/api/stats/summary/${user.id}`),
        ]);
        const progressData =
          progressRes.status === "fulfilled" ? progressRes.value.data : null;
        const summaryData =
          summaryRes.status === "fulfilled" ? summaryRes.value.data : null;
        const attempted = new Set();
        (progressData?.attemptsByProblem || []).forEach((item) => {
          if (item.slug) attempted.add(item.slug);
        });
        setAttemptedSet(attempted);
        const solved = new Set();
        (summaryData?.solvedProblems || []).forEach((item) => {
          if (item.problemSlug) solved.add(item.problemSlug);
        });
        setSolvedSet(solved);

        let recommendationLimit = 6;
        try {
          const expConfig = await getExperimentConfig();
          const variant = getAssignedVariant(
            expConfig,
            "mocktests_recommendation_limit_v1",
            "control"
          );
          const payload = getExperimentPayload(
            expConfig,
            "mocktests_recommendation_limit_v1",
            {}
          );
          const parsedLimit = Number(payload?.recommendationLimit);
          if (Number.isFinite(parsedLimit) && parsedLimit > 0) {
            recommendationLimit = Math.floor(parsedLimit);
          }
          setExperimentVariant(variant || "control");
          await trackExposure({
            experimentKey: "mocktests_recommendation_limit_v1",
            variant: variant || "control",
            page: "/mock-tests",
            payload: { recommendationLimit },
          });
        } catch {
          // Ignore experiment fetch/exposure errors.
        }

        setAdaptiveLoading(true);
        setAdaptiveError("");
        try {
          const adaptiveRes = await axios.get(`/api/stats/adaptive/${user.id}/recommendations`, {
            params: { limit: recommendationLimit },
          });
          const rows = adaptiveRes.data?.recommendations || [];
          setAdaptiveRecommendations(rows);
          setAdaptiveRating(adaptiveRes.data?.adaptive?.overallRating ?? null);
        } catch (err) {
          setAdaptiveError(err.response?.data?.error || "Adaptive recommendations unavailable");
        } finally {
          setAdaptiveLoading(false);
        }
      } catch {
        // Ignore progress errors.
      }
    };
    loadProgress();
  }, []);

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return mockProblems.filter((p) => {
      const searchMatch =
        query.length === 0 ||
        p.title.toLowerCase().includes(query) ||
        p.slug.toLowerCase().includes(query) ||
        p.topics.some((t) => t.toLowerCase().includes(query)) ||
        p.difficulty.toLowerCase().includes(query);
      const topicMatch =
        selectedTopics.size === 0 || p.topics.some((t) => selectedTopics.has(t));
      const difficultyMatch = difficulty === "All" || p.difficulty === difficulty;
      let statusMatch = true;
      if (status === "Solved") statusMatch = solvedSet.has(p.slug);
      if (status === "Unsolved") statusMatch = !solvedSet.has(p.slug);
      if (status === "Attempted") statusMatch = attemptedSet.has(p.slug);
      if (status === "Unattempted") statusMatch = !attemptedSet.has(p.slug);
      return searchMatch && topicMatch && difficultyMatch && statusMatch;
    });
  }, [searchQuery, selectedTopics, difficulty, status, solvedSet, attemptedSet]);

  return (
    <div className="mocktests">
      <div className="mocktests-hero">
        <h1>Mock Tests</h1>
        <p>Pick topics and difficulty, then practice curated problems inside SkillSprint.</p>
      </div>

      <div className="mocktests-results">
        <div className="results-header">
          <h3>Recommended For You</h3>
          <span>
            {adaptiveRating ? `Rating ${adaptiveRating}` : "Adaptive engine"} - {experimentVariant}
          </span>
        </div>
        {adaptiveLoading && <div className="results-empty">Loading personalized recommendations...</div>}
        {!adaptiveLoading && adaptiveError && <div className="results-empty">{adaptiveError}</div>}
        {!adaptiveLoading && !adaptiveError && adaptiveRecommendations.length === 0 && (
          <div className="results-empty">No recommendations yet. Solve a few problems to personalize.</div>
        )}
        {!adaptiveLoading && !adaptiveError && adaptiveRecommendations.length > 0 && (
          <div className="results-grid">
            {adaptiveRecommendations.map((p) => (
              <Link
                key={`rec-${p.slug}`}
                className={`problem-card difficulty-${String(p.difficulty || "easy").toLowerCase()}`}
                to={`/mock-tests/${p.slug}`}
              >
                <div className="problem-meta">
                  <span className="difficulty">{p.difficulty}</span>
                  <span className="topics">
                    Target {(Number(p.expectedSolveProbability) * 100).toFixed(0)}%
                  </span>
                </div>
                <h4>{p.title}</h4>
                <p className="problem-slug">{p.slug}</p>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="mocktests-panel">
        <div className="mocktests-filters">
          <div className="filter-block">
            <h3>Search</h3>
            <input
              className="search-input"
              type="text"
              placeholder="Search by title, slug, topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-block">
            <h3>Topics</h3>
            <div className="topic-list">
              {TOPICS.map((topic) => (
                <label key={topic} className="chip">
                  <input
                    type="checkbox"
                    checked={selectedTopics.has(topic)}
                    onChange={() => toggleTopic(topic)}
                  />
                  <span>{topic.toUpperCase()}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="filter-block">
            <h3>Difficulty</h3>
            <div className="difficulty-row">
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                {DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <button
                className="reset-btn"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedTopics(new Set(TOPICS));
                  setDifficulty("All");
                  setStatus("All");
                }}
              >
                Reset
              </button>
            </div>
          </div>

          <div className="filter-block">
            <h3>Status</h3>
            <div className="difficulty-row">
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mocktests-results">
          <div className="results-header">
            <h3>Problems</h3>
            <span>{filtered.length} results</span>
          </div>

          <div className="results-grid">
            {filtered.length === 0 && (
              <div className="results-empty">No problems match your filters.</div>
            )}
            {filtered.map((p) => (
              <Link
                key={p.id}
                className={`problem-card difficulty-${p.difficulty.toLowerCase()}`}
                to={`/mock-tests/${p.slug}`}
              >
                <div className="problem-meta">
                  <span className="difficulty">{p.difficulty}</span>
                  <span className="topics">{p.topics.join(", ")}</span>
                </div>
                <h4>{p.title}</h4>
                <p className="problem-slug">{p.slug}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
