import mockProblemsMeta from "../../../frontend/src/data/leetcodeProblems.meta.js";

const DIFFICULTY_BASE_RATING = {
  easy: 1050,
  medium: 1250,
  hard: 1450,
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const normalizeDifficulty = (value) => String(value || "Easy").trim().toLowerCase();

const asNumber = (value, fallback) => {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
};

export const expectedSolveProbability = (userRating, problemRating) =>
  1 / (1 + 10 ** ((problemRating - userRating) / 400));

export const getProblemRating = (problem) => {
  const normalized = normalizeDifficulty(problem?.difficulty);
  return DIFFICULTY_BASE_RATING[normalized] || DIFFICULTY_BASE_RATING.medium;
};

export const ensureAdaptiveProfile = (user) => {
  if (!user.adaptive) {
    user.adaptive = {};
  }
  user.adaptive.overallRating = asNumber(user.adaptive.overallRating, 1200);
  user.adaptive.kFactor = asNumber(user.adaptive.kFactor, 24);
  user.adaptive.targetLower = clamp(asNumber(user.adaptive.targetLower, 0.6), 0.4, 0.95);
  user.adaptive.targetUpper = clamp(asNumber(user.adaptive.targetUpper, 0.75), 0.45, 0.98);
  if (user.adaptive.targetUpper < user.adaptive.targetLower) {
    const tmp = user.adaptive.targetLower;
    user.adaptive.targetLower = user.adaptive.targetUpper;
    user.adaptive.targetUpper = tmp;
  }
  if (!Array.isArray(user.adaptive.topics)) {
    user.adaptive.topics = [];
  }
  return user.adaptive;
};

const ensureTopic = (profile, topic) => {
  const normalizedTopic = String(topic || "").trim().toLowerCase();
  if (!normalizedTopic) return null;
  let row = profile.topics.find((item) => item.topic === normalizedTopic);
  if (!row) {
    row = {
      topic: normalizedTopic,
      rating: profile.overallRating || 1200,
      attempts: 0,
      solved: 0,
      lastUpdatedAt: new Date(),
    };
    profile.topics.push(row);
  }
  return row;
};

export const updateAdaptiveAfterJudge = (user, { problem, passed }) => {
  const profile = ensureAdaptiveProfile(user);
  const k = profile.kFactor || 24;
  const problemRating = getProblemRating(problem);
  const current = profile.overallRating || 1200;
  const expected = expectedSolveProbability(current, problemRating);
  const actual = passed ? 1 : 0;
  const updated = current + k * (actual - expected);
  profile.overallRating = Math.round(clamp(updated, 600, 2400));

  const topics = Array.isArray(problem?.topics) ? problem.topics : [];
  for (const topic of topics.slice(0, 4)) {
    const row = ensureTopic(profile, topic);
    if (!row) continue;
    const topicExpected = expectedSolveProbability(row.rating, problemRating);
    row.rating = Math.round(clamp(row.rating + k * (actual - topicExpected), 600, 2400));
    row.attempts = (row.attempts || 0) + 1;
    row.solved = (row.solved || 0) + (passed ? 1 : 0);
    row.lastUpdatedAt = new Date();
  }
  profile.lastUpdatedAt = new Date();

  return {
    overallRating: profile.overallRating,
    expectedSolveProbability: Number(expected.toFixed(3)),
    targetBand: { lower: profile.targetLower, upper: profile.targetUpper },
  };
};

const hasAnyTopic = (problemTopics, preferredTopics) => {
  if (!preferredTopics || preferredTopics.length === 0) return true;
  const set = new Set(preferredTopics.map((item) => String(item || "").toLowerCase()));
  return (problemTopics || []).some((topic) => set.has(String(topic || "").toLowerCase()));
};

export const recommendAdaptiveProblems = ({
  user,
  solvedSet = new Set(),
  attemptedSet = new Set(),
  limit = 8,
  topicFilter = [],
  difficultyFilter = "all",
}) => {
  const profile = ensureAdaptiveProfile(user);
  const userRating = profile.overallRating || 1200;
  const targetMid = (profile.targetLower + profile.targetUpper) / 2;
  const difficulty = String(difficultyFilter || "all").toLowerCase();

  const ranked = [];
  for (const problem of mockProblemsMeta || []) {
    const slug = problem?.slug;
    if (!slug) continue;
    const normalizedDifficulty = normalizeDifficulty(problem.difficulty);
    if (difficulty !== "all" && normalizedDifficulty !== difficulty) continue;
    if (!hasAnyTopic(problem.topics, topicFilter)) continue;
    const problemRating = getProblemRating(problem);
    const expected = expectedSolveProbability(userRating, problemRating);
    const inBand = expected >= profile.targetLower && expected <= profile.targetUpper;
    const gap = Math.abs(expected - targetMid);
    const solvedPenalty = solvedSet.has(slug) ? 0.3 : 0;
    const attemptedPenalty = attemptedSet.has(slug) ? 0.1 : 0;
    const score = gap + solvedPenalty + attemptedPenalty;
    ranked.push({
      slug,
      title: problem.title,
      difficulty: problem.difficulty,
      topics: problem.topics || [],
      expectedSolveProbability: Number(expected.toFixed(3)),
      recommended: inBand,
      rankScore: Number(score.toFixed(4)),
    });
  }

  ranked.sort((a, b) => {
    if (a.recommended !== b.recommended) return a.recommended ? -1 : 1;
    return a.rankScore - b.rankScore;
  });

  return ranked.slice(0, clamp(limit, 1, 20));
};
