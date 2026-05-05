const WEIGHTS = {
  accuracy: 0.5,
  efficiency: 0.2,
  timeDiscipline: 0.15,
  difficultyWeight: 0.1,
  consistency: 0.05,
};

const DIFFICULTY_WEIGHT = {
  easy: 0.7,
  medium: 1.0,
  hard: 1.3,
};

const DIFFICULTY_TARGET_SECONDS = {
  easy: 900,
  medium: 1800,
  hard: 2700,
};

const clamp01 = (value) => Math.min(1, Math.max(0, value));

const normalizeDifficulty = (value) => String(value || "easy").trim().toLowerCase();

const round = (value) => Number(value.toFixed(4));

const computeConsistency = (recentStatuses = [], currentPassed = false) => {
  const mapped = recentStatuses
    .map((status) => (String(status || "").toLowerCase() === "passed" ? 1 : 0))
    .slice(0, 10);
  mapped.unshift(currentPassed ? 1 : 0);
  let ema = mapped[0] || 0;
  const alpha = 0.35;
  for (let index = 1; index < mapped.length; index += 1) {
    ema = alpha * mapped[index] + (1 - alpha) * ema;
  }
  return clamp01(ema);
};

export const computeSubmissionScore = ({
  passedCount = 0,
  totalCount = 0,
  elapsedSeconds = 0,
  difficulty = "easy",
  recentStatuses = [],
}) => {
  const normalizedDifficulty = normalizeDifficulty(difficulty);
  const total = Math.max(1, Number(totalCount) || 1);
  const passed = Math.max(0, Math.min(total, Number(passedCount) || 0));
  const elapsed = Math.max(0, Number(elapsedSeconds) || 0);
  const targetSeconds = DIFFICULTY_TARGET_SECONDS[normalizedDifficulty] || 1800;

  const accuracy = clamp01(passed / total);
  const efficiency = clamp01(1 - elapsed / (targetSeconds * 2));
  const timeDiscipline = clamp01(1 - elapsed / 3600);
  const rawDifficultyWeight = DIFFICULTY_WEIGHT[normalizedDifficulty] || 1.0;
  const difficultyWeight = clamp01(rawDifficultyWeight / 1.3);
  const consistency = computeConsistency(recentStatuses, passed === total);

  const normalizedScore =
    WEIGHTS.accuracy * accuracy +
    WEIGHTS.efficiency * efficiency +
    WEIGHTS.timeDiscipline * timeDiscipline +
    WEIGHTS.difficultyWeight * difficultyWeight +
    WEIGHTS.consistency * consistency;

  const scoreTotal = Math.round(Math.min(100, Math.max(0, normalizedScore * 100)));
  const scoreBand =
    scoreTotal >= 85
      ? "excellent"
      : scoreTotal >= 70
      ? "strong"
      : scoreTotal >= 50
      ? "developing"
      : "needs_work";

  return {
    scoreTotal,
    scoreBand,
    scoreModelVersion: "v1",
    scoreBreakdown: {
      accuracy: round(accuracy),
      efficiency: round(efficiency),
      timeDiscipline: round(timeDiscipline),
      difficultyWeight: round(difficultyWeight),
      consistency: round(consistency),
    },
  };
};
