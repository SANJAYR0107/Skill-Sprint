import { useEffect, useMemo, useState } from "react";
import axios from "../api/axios";
import aptitudeQuestions from "../data/aptitudeQuestions";
import "../styles/aptitude.css";

const TOTAL_QUESTIONS = 50;
const FRESH_ATTEMPTS = 10;

const pickRandomQuestions = (items, count) => {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
};

const adaptiveProfileByScore = (scorePercent) => {
  if (scorePercent >= 80) {
    return {
      label: "Advanced",
      distribution: { Easy: 10, Medium: 20, Hard: 20 },
    };
  }
  if (scorePercent >= 60) {
    return {
      label: "Balanced",
      distribution: { Easy: 15, Medium: 20, Hard: 15 },
    };
  }
  return {
    label: "Foundation",
    distribution: { Easy: 25, Medium: 15, Hard: 10 },
  };
};

const buildAdaptiveSet = (questionPool, distribution) => {
  const selected = [];
  const usedIds = new Set();

  ["Easy", "Medium", "Hard"].forEach((difficulty) => {
    const bucket = questionPool.filter((q) => (q.difficulty || "Medium") === difficulty);
    const picked = pickRandomQuestions(bucket, distribution[difficulty] || 0);
    picked.forEach((q) => {
      selected.push(q);
      usedIds.add(q.id);
    });
  });

  if (selected.length < TOTAL_QUESTIONS) {
    const remaining = questionPool.filter((q) => !usedIds.has(q.id));
    const filler = pickRandomQuestions(remaining, TOTAL_QUESTIONS - selected.length);
    filler.forEach((q) => selected.push(q));
  }

  return pickRandomQuestions(selected, TOTAL_QUESTIONS);
};

const buildAttemptPlan = (questionPool, attemptNumber, history) => {
  if (attemptNumber <= FRESH_ATTEMPTS) {
    const start = (attemptNumber - 1) * TOTAL_QUESTIONS;
    return {
      mode: "fresh",
      modeLabel: "Fresh Set",
      difficultyProfile: "Default",
      questions: questionPool.slice(start, start + TOTAL_QUESTIONS),
    };
  }

  const latestScore = Number(history?.[0]?.scorePercent || 0);
  const profile = adaptiveProfileByScore(latestScore);
  return {
    mode: "adaptive-mixed",
    modeLabel: "Adaptive Mixed",
    difficultyProfile: profile.label,
    questions: buildAdaptiveSet(questionPool, profile.distribution),
  };
};

const buildBreakdown = (questions, answers, key) => {
  const bucket = questions.reduce((acc, q, idx) => {
    const bucketKey = q[key] || "Unknown";
    if (!acc[bucketKey]) {
      acc[bucketKey] = { key: bucketKey, total: 0, correct: 0 };
    }
    acc[bucketKey].total += 1;
    if (answers[idx] === q.answer) {
      acc[bucketKey].correct += 1;
    }
    return acc;
  }, {});

  return Object.values(bucket);
};

const formatAttemptDate = (value) => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString();
};

export default function Aptitude() {
  const questionPool = useMemo(() => aptitudeQuestions, []);
  const initialPlan = useMemo(() => buildAttemptPlan(questionPool, 1, []), [questionPool]);

  const [attemptNumber, setAttemptNumber] = useState(1);
  const [attemptPlan, setAttemptPlan] = useState(initialPlan);
  const [questions, setQuestions] = useState(initialPlan.questions);
  const [answers, setAnswers] = useState(() => Array(TOTAL_QUESTIONS).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const [attemptHistory, setAttemptHistory] = useState([]);
  const [showAllAttempts, setShowAllAttempts] = useState(false);
  const [historyError, setHistoryError] = useState("");
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    let mounted = true;

    const loadHistory = async () => {
      try {
        const res = await axios.get("/api/aptitude/history");
        if (!mounted) return;
        const history = Array.isArray(res.data?.history) ? res.data.history : [];
        const lastAttemptNumber = Number(res.data?.lastAttemptNumber || 0);
        const nextAttempt = Math.max(lastAttemptNumber + 1, 1);
        const nextPlan = buildAttemptPlan(questionPool, nextAttempt, history);

        setAttemptHistory(history);
        setAttemptNumber(nextAttempt);
        setAttemptPlan(nextPlan);
        setQuestions(nextPlan.questions);
        setAnswers(Array(nextPlan.questions.length).fill(null));
      } catch {
        if (!mounted) return;
        setHistoryError("History sync unavailable. Local attempt mode is active.");
      }
    };

    loadHistory();

    return () => {
      mounted = false;
    };
  }, [questionPool]);

  const answeredCount = answers.filter((value) => value !== null).length;
  const correctCount = submitted
    ? questions.reduce(
        (count, q, index) => (answers[index] === q.answer ? count + 1 : count),
        0
      )
    : 0;
  const wrongCount = submitted ? questions.length - correctCount : 0;
  const scorePercent = submitted ? Math.round((correctCount / questions.length) * 100) : 0;

  const handleSelect = (questionIndex, optionIndex) => {
    if (submitted) return;
    const next = [...answers];
    next[questionIndex] = optionIndex;
    setAnswers(next);
  };

  const handleSubmit = async () => {
    const currentCorrectCount = questions.reduce(
      (count, q, index) => (answers[index] === q.answer ? count + 1 : count),
      0
    );
    const currentWrongCount = questions.length - currentCorrectCount;
    const currentScorePercent = Math.round((currentCorrectCount / questions.length) * 100);

    setSubmitted(true);
    setSaveError("");

    const payload = {
      attemptNumber,
      totalQuestions: questions.length,
      correctCount: currentCorrectCount,
      wrongCount: currentWrongCount,
      scorePercent: currentScorePercent,
      mode: attemptPlan.mode,
      difficultyProfile: attemptPlan.difficultyProfile,
      topicBreakdown: buildBreakdown(questions, answers, "topic"),
      difficultyBreakdown: buildBreakdown(questions, answers, "difficulty"),
      createdAt: new Date().toISOString(),
    };

    setAttemptHistory((prev) => [payload, ...prev]);

    try {
      const res = await axios.post("/api/aptitude/attempt", payload);
      if (Array.isArray(res.data?.history)) {
        setAttemptHistory(res.data.history);
      }
    } catch {
      setSaveError("Could not save this attempt to server. It is still available locally.");
    }
  };

  const handleReset = () => {
    const nextAttempt = attemptNumber + 1;
    const nextPlan = buildAttemptPlan(questionPool, nextAttempt, attemptHistory);

    setSubmitted(false);
    setAttemptNumber(nextAttempt);
    setAttemptPlan(nextPlan);
    setQuestions(nextPlan.questions);
    setAnswers(Array(nextPlan.questions.length).fill(null));
    setSaveError("");
  };

  const visibleHistory = useMemo(
    () => (showAllAttempts ? attemptHistory : attemptHistory.slice(0, 3)),
    [attemptHistory, showAllAttempts]
  );

  return (
    <div className="aptitude-page">
      <div className="aptitude-hero">
        <h1>Aptitude Arena</h1>
        <p>
          Attempt {attemptNumber}: Attend all {questions.length} MCQs, check your score, and
          review correct and wrong answers.
        </p>
      </div>

      <section className="aptitude-summary">
        <div className="summary-item">
          <span>Total Questions</span>
          <strong>{questions.length}</strong>
        </div>
        <div className="summary-item">
          <span>Attempt</span>
          <strong>{attemptNumber}</strong>
        </div>
        <div className="summary-item">
          <span>Mode</span>
          <strong>{attemptPlan.modeLabel}</strong>
        </div>
        <div className="summary-item">
          <span>Difficulty Profile</span>
          <strong>{attemptPlan.difficultyProfile}</strong>
        </div>
        <div className="summary-item">
          <span>Answered</span>
          <strong>
            {answeredCount}/{questions.length}
          </strong>
        </div>
        {submitted && (
          <>
            <div className="summary-item">
              <span>Score</span>
              <strong>
                {correctCount}/{questions.length} ({scorePercent}%)
              </strong>
            </div>
            <div className="summary-item">
              <span>Correct / Wrong</span>
              <strong>
                {correctCount} / {wrongCount}
              </strong>
            </div>
          </>
        )}
      </section>

      {(historyError || saveError) && (
        <p className="aptitude-note">{saveError || historyError}</p>
      )}

      <div className="aptitude-actions">
        {!submitted && (
          <button
            type="button"
            className="aptitude-submit"
            onClick={handleSubmit}
          >
            Submit Quiz
          </button>
        )}
        {submitted && (
          <button type="button" className="aptitude-submit" onClick={handleReset}>
            Next Attempt
          </button>
        )}
      </div>

      {attemptHistory.length > 0 && (
        <section className="aptitude-history">
          <div className="history-head">
            <h2>Attempt History</h2>
            {!showAllAttempts ? (
              <button
                type="button"
                className="history-view-btn"
                onClick={() => setShowAllAttempts(true)}
              >
                View All Attempts
              </button>
            ) : (
              <button
                type="button"
                className="history-view-btn"
                onClick={() => setShowAllAttempts(false)}
              >
                Show Fewer
              </button>
            )}
          </div>
          <div className="history-list">
            {visibleHistory.map((item) => (
              <div className="history-row" key={`${item.attemptNumber}-${item.createdAt || "local"}`}>
                <span>#{item.attemptNumber}</span>
                <span>{item.scorePercent}%</span>
                <span>
                  {item.correctCount}/{item.totalQuestions}
                </span>
                <span>{item.mode || "fresh"}</span>
                <span>{formatAttemptDate(item.createdAt)}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="aptitude-list">
        {questions.map((q, qIndex) => {
          const userAnswer = answers[qIndex];
          const isCorrect = userAnswer === q.answer;
          const statusClass = submitted ? (isCorrect ? "correct" : "wrong") : "";
          return (
            <section key={q.id} className={`aptitude-question ${statusClass}`}>
              <div className="question-head">
                <h2>
                  Q{qIndex + 1}. {q.question}
                </h2>
                <span>
                  {q.topic} | {q.difficulty}
                </span>
              </div>

              <div className="options-grid">
                {q.options.map((option, optionIndex) => {
                  const selected = userAnswer === optionIndex;
                  const rightOption = q.answer === optionIndex;
                  let className = "option-btn";
                  if (selected) className += " selected";
                  if (submitted && rightOption) className += " answer-correct";
                  if (submitted && selected && !rightOption) className += " answer-wrong";
                  return (
                    <button
                      type="button"
                      key={`${q.id}-${option}`}
                      className={className}
                      onClick={() => handleSelect(qIndex, optionIndex)}
                      disabled={submitted}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <p className="review-line">
                  Your answer: <strong>{userAnswer !== null ? q.options[userAnswer] : "Not answered"}</strong>{" "}
                  | Correct answer: <strong>{q.options[q.answer]}</strong>
                </p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
