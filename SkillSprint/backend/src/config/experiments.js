const parseBool = (value, fallback) => {
  if (typeof value === "undefined") return fallback;
  const normalized = String(value).trim().toLowerCase();
  if (["1", "true", "yes", "on"].includes(normalized)) return true;
  if (["0", "false", "no", "off"].includes(normalized)) return false;
  return fallback;
};

const parsePercent = (value, fallback = 100) => {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(0, Math.min(100, Math.floor(num)));
};

export const FEATURE_FLAGS = {
  adaptive_recommendations: {
    default: parseBool(process.env.FLAG_ADAPTIVE_RECOMMENDATIONS, true),
    rollout: parsePercent(process.env.FLAG_ADAPTIVE_RECOMMENDATIONS_ROLLOUT, 100),
    description: "Show personalized adaptive recommendations.",
  },
  judge_queue_distributed: {
    default: parseBool(process.env.FLAG_JUDGE_QUEUE_DISTRIBUTED, true),
    rollout: parsePercent(process.env.FLAG_JUDGE_QUEUE_DISTRIBUTED_ROLLOUT, 100),
    description: "Use distributed queue + worker architecture for judge pipeline.",
  },
  enhanced_submission_scorecard: {
    default: parseBool(process.env.FLAG_ENHANCED_SUBMISSION_SCORECARD, true),
    rollout: parsePercent(process.env.FLAG_ENHANCED_SUBMISSION_SCORECARD_ROLLOUT, 100),
    description: "Show detailed score-band breakdown on submission summary.",
  },
};

export const EXPERIMENTS = {
  mocktests_recommendation_limit_v1: {
    enabled: parseBool(process.env.EXP_MOCKTESTS_RECOMMENDATION_LIMIT_V1, true),
    description: "Test larger recommendation volume on Mock Tests landing.",
    variants: [
      { key: "control", weight: 50, payload: { recommendationLimit: 6 } },
      { key: "expanded", weight: 50, payload: { recommendationLimit: 10 } },
    ],
  },
  mockproblem_submit_copy_v1: {
    enabled: parseBool(process.env.EXP_MOCKPROBLEM_SUBMIT_COPY_V1, true),
    description: "Test submit CTA wording in problem editor.",
    variants: [
      { key: "control", weight: 50, payload: { submitLabel: "Submit" } },
      { key: "confidence", weight: 50, payload: { submitLabel: "Submit Final Answer" } },
    ],
  },
};

