import { computeSubmissionScore } from "../src/services/scoringEngine.js";

describe("scoringEngine", () => {
  it("returns an excellent band for high-accuracy fast hard submissions", () => {
    const result = computeSubmissionScore({
      passedCount: 5,
      totalCount: 5,
      elapsedSeconds: 300,
      difficulty: "hard",
      recentStatuses: ["passed", "passed", "passed"],
    });

    expect(result.scoreBand).toBe("excellent");
    expect(result.scoreTotal).toBeGreaterThanOrEqual(85);
    expect(result.scoreModelVersion).toBe("v1");
    expect(result.scoreBreakdown.difficultyWeight).toBe(1);
  });

  it("clamps invalid inputs and keeps score in the expected range", () => {
    const result = computeSubmissionScore({
      passedCount: 10,
      totalCount: 3,
      elapsedSeconds: 90000,
      difficulty: "unknown",
      recentStatuses: ["failed", "failed", "failed"],
    });

    expect(result.scoreTotal).toBeGreaterThanOrEqual(0);
    expect(result.scoreTotal).toBeLessThanOrEqual(100);
    expect(result.scoreBreakdown.accuracy).toBe(1);
    expect(result.scoreBreakdown.efficiency).toBe(0);
    expect(result.scoreBreakdown.timeDiscipline).toBe(0);
    expect(result.scoreBreakdown.difficultyWeight).toBeCloseTo(0.7692, 4);
    expect(["excellent", "strong", "developing", "needs_work"]).toContain(result.scoreBand);
  });

  it("penalizes low consistency when recent history is mostly failed", () => {
    const stable = computeSubmissionScore({
      passedCount: 2,
      totalCount: 3,
      elapsedSeconds: 1200,
      difficulty: "medium",
      recentStatuses: ["passed", "passed", "passed", "passed"],
    });

    const unstable = computeSubmissionScore({
      passedCount: 2,
      totalCount: 3,
      elapsedSeconds: 1200,
      difficulty: "medium",
      recentStatuses: ["failed", "failed", "failed", "failed"],
    });

    expect(stable.scoreBreakdown.consistency).toBeGreaterThan(unstable.scoreBreakdown.consistency);
    expect(stable.scoreTotal).toBeGreaterThan(unstable.scoreTotal);
  });
});
