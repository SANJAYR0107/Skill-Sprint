import "../styles/dashboard.css";
import { useState } from "react";
import axios from "../api/axios";

export default function AIPlanner() {
  const [goal, setGoal] = useState("");
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [resumeLoading, setResumeLoading] = useState(false);
  const [resumeError, setResumeError] = useState("");
  const [resumeQuestions, setResumeQuestions] = useState(null);

  const generate = async () => {
    if (!goal.trim()) return;

    setLoading(true);
    setError("");

    try {
      const res = await axios.post("/api/ai/planner", { goal });
      setPlan(res.data.reply || "");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to get AI response");
    } finally {
      setLoading(false);
    }
  };

  const generateResumeQuestions = async () => {
    if (!resumeText.trim()) return;

    setResumeLoading(true);
    setResumeError("");
    setResumeQuestions(null);

    try {
      const res = await axios.post("/api/ai/resume-questions", { resumeText });
      setResumeQuestions(res.data || null);
    } catch (err) {
      setResumeError(err.response?.data?.error || "Failed to generate questions");
    } finally {
      setResumeLoading(false);
    }
  };

  return (
    <div className="dashboard-wrapper">
      <h1>AI Study Planner</h1>

      <input
        className="planner-input"
        placeholder="Enter your goal"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />

      <button onClick={generate} disabled={loading}>
        {loading ? "Generating..." : "Generate Plan"}
      </button>

      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {plan && (
        <div className="plan-box">
          {plan.split("\n").map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      )}

      <h2 style={{ marginTop: 24 }}>Resume Question Generator</h2>
      <textarea
        className="planner-input"
        placeholder="Paste resume text here"
        value={resumeText}
        onChange={(e) => setResumeText(e.target.value)}
        rows={10}
      />
      <button onClick={generateResumeQuestions} disabled={resumeLoading}>
        {resumeLoading ? "Generating..." : "Generate Interview Questions"}
      </button>

      {resumeError && <p style={{ color: "red" }}>Error: {resumeError}</p>}

      {resumeQuestions && (
        <div className="plan-box">
          <pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>
            {JSON.stringify(resumeQuestions, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
