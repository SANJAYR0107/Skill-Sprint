import {
  ensureAdaptiveProfile,
  expectedSolveProbability,
  getProblemRating,
  recommendAdaptiveProblems,
  updateAdaptiveAfterJudge,
} from "../src/services/adaptiveDifficulty.js";

describe("adaptiveDifficulty service", () => {
  it("normalizes profile defaults and clamps invalid ranges", () => {
    const user = {
      adaptive: {
        overallRating: "bad-value",
        kFactor: "bad-value",
        targetLower: 0.95,
        targetUpper: 0.4,
        topics: "not-an-array",
      },
    };

    const profile = ensureAdaptiveProfile(user);

    expect(profile.overallRating).toBe(1200);
    expect(profile.kFactor).toBe(24);
    expect(profile.targetLower).toBe(0.45);
    expect(profile.targetUpper).toBe(0.95);
    expect(Array.isArray(profile.topics)).toBe(true);
  });

  it("maps problem difficulty to ratings with sensible defaults", () => {
    expect(getProblemRating({ difficulty: "Easy" })).toBe(1050);
    expect(getProblemRating({ difficulty: "medium" })).toBe(1250);
    expect(getProblemRating({ difficulty: "HARD" })).toBe(1450);
    expect(getProblemRating({ difficulty: "unknown" })).toBe(1250);
    expect(getProblemRating(null)).toBe(1050);
  });

  it("updates overall and per-topic ratings after judge result", () => {
    const user = {
      adaptive: {
        overallRating: 1200,
        kFactor: 24,
        targetLower: 0.6,
        targetUpper: 0.75,
        topics: [],
      },
    };

    const result = updateAdaptiveAfterJudge(user, {
      problem: {
        difficulty: "hard",
        topics: ["Arrays", "DP", "Graph", "Math", "Greedy"],
      },
      passed: true,
    });

    expect(result.overallRating).toBeGreaterThan(1200);
    expect(result.expectedSolveProbability).toBeGreaterThan(0);
    expect(result.expectedSolveProbability).toBeLessThan(1);
    expect(result.targetBand).toEqual({ lower: 0.6, upper: 0.75 });
    // Topic updates are capped to first 4 items.
    expect(user.adaptive.topics).toHaveLength(4);
    for (const topic of user.adaptive.topics) {
      expect(topic.topic).toBe(topic.topic.toLowerCase());
      expect(topic.attempts).toBe(1);
      expect(topic.solved).toBe(1);
      expect(topic.rating).toBeGreaterThan(1200);
    }
  });

  it("returns bounded recommendations and supports topic filtering", () => {
    const user = { adaptive: { overallRating: 1200, topics: [] } };

    const recs = recommendAdaptiveProblems({
      user,
      solvedSet: new Set(),
      attemptedSet: new Set(),
      limit: 2,
      difficultyFilter: "all",
      topicFilter: [],
    });

    expect(recs.length).toBeLessThanOrEqual(2);
    expect(recs.length).toBeGreaterThan(0);
    expect(recs[0]).toEqual(
      expect.objectContaining({
        slug: expect.any(String),
        title: expect.any(String),
        expectedSolveProbability: expect.any(Number),
      })
    );
    expect(recs[0].expectedSolveProbability).toBeGreaterThan(0);
    expect(recs[0].expectedSolveProbability).toBeLessThan(1);

    const impossibleTopic = recommendAdaptiveProblems({
      user,
      topicFilter: ["__topic_that_should_not_exist__"],
      limit: 8,
    });
    expect(impossibleTopic).toEqual([]);
  });

  it("compute solve probability is monotonic with rating gap", () => {
    const easier = expectedSolveProbability(1300, 1100);
    const harder = expectedSolveProbability(1100, 1300);
    expect(easier).toBeGreaterThan(harder);
  });
});
