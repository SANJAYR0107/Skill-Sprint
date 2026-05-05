import {
  ensureSkills,
  computeAccuracy,
  computeLevel,
  getProblemXp,
  toUtcDateString,
  getUtcWeekStart,
  getWeeklyXpByWeekOffset,
  ensureWeeklyXpWindow,
  updateLoginStreak,
  updateDailyChallengeStreak,
  applySolvedProblem,
} from "../src/services/statsService.js";

describe("statsService utilities", () => {
  it("ensureSkills returns default when user has none", () => {
    const out = ensureSkills({});
    expect(Array.isArray(out)).toBeTruthy();
    expect(out[0].name).toBeDefined();
  });

  it("ensureSkills preserves provided totals and solved values", () => {
    const user = { skills: [{ name: "DSA", total: 99, solved: 5 }] };
    const out = ensureSkills(user);
    const d = out.find((s) => s.name === "DSA");
    expect(d.total).toBe(99);
    expect(d.solved).toBe(5);
  });

  it("computeAccuracy handles zero attempted and normal cases", () => {
    expect(computeAccuracy(0, 0)).toBe(0);
    expect(computeAccuracy(3, 4)).toBe(Math.round((3 / 4) * 100));
  });

  it("computeLevel thresholds", () => {
    expect(computeLevel(90, 10)).toBe("Advanced");
    expect(computeLevel(75, 25)).toBe("Intermediate");
    expect(computeLevel(10, 1)).toBe("Beginner");
  });

  it("getProblemXp returns proper XP per difficulty", () => {
    expect(getProblemXp("Easy")).toBe(10);
    expect(getProblemXp("Medium")).toBe(20);
    expect(getProblemXp("Hard")).toBe(30);
  });

  it("toUtcDateString and getUtcWeekStart produce consistent results", () => {
    const now = new Date("2026-02-19T12:34:56Z");
    const s = toUtcDateString(now);
    expect(typeof s).toBe("string");
    const weekStart = getUtcWeekStart(now);
    expect(weekStart.getUTCDay()).not.toBe(undefined);
  });

  it("weekly xp window reset and retrieval", () => {
    const user = { weeklyXp: [1, 2, 3, 4, 5, 6, 7], weeklyXpWeekStart: new Date(0) };
    const changed = ensureWeeklyXpWindow(user, new Date());
    expect(user.weeklyXpWeekStart).toBeDefined();
    expect(Array.isArray(user.weeklyXp)).toBeTruthy();
    expect(changed).toBeTruthy();
  });

  it("getWeeklyXpByWeekOffset returns normalized array", () => {
    const now = new Date();
    const weekStart = getUtcWeekStart(now);
    const user = { weeklyXpWeekStart: weekStart, weeklyXp: [1, 2, 3, 4, 5, 6, 7] };
    const data = getWeeklyXpByWeekOffset(user, 0, now);
    expect(Array.isArray(data)).toBeTruthy();
    expect(data.length).toBe(7);
  });

  it("updateLoginStreak sets values correctly across days", () => {
    const user = {};
    expect(updateLoginStreak(user)).toBeTruthy();
    const prev = { lastLoginAt: new Date().toISOString(), loginStreak: 1 };
    expect(updateLoginStreak(prev)).toBeFalsy();
  });

  it("updateDailyChallengeStreak first and consecutive updates", () => {
    const user = {};
    const r1 = updateDailyChallengeStreak(user, "slug1", new Date());
    expect(r1.updated).toBeTruthy();
    const r2 = updateDailyChallengeStreak(user, "slug2", new Date());
    expect(r2.updated).toBeFalsy();
  });

  it("applySolvedProblem increases xp, solvedProblems and planner updates", () => {
    const user = { xp: 0, solvedProblems: [], planner: { days: [{ problems: [{ slug: 'p1', completed: false }] }] } };
    applySolvedProblem(user, { passed: false, slug: 'p1' });
    expect(user.xp).toBe(0);
    applySolvedProblem(user, { passed: true, slug: 'p1', difficulty: 'Easy', skill: 'DSA' });
    expect(user.xp).toBeGreaterThan(0);
    expect(user.solvedProblems.includes('p1')).toBeTruthy();
    expect(user.planner.days[0].problems[0].completed).toBeTruthy();
  });
});
describe("statsService weekly xp window", () => {
  it("resets weekly xp when stored week is stale", () => {
    const user = {
      weeklyXp: [10, 20, 30, 40, 50, 60, 70],
      weeklyXpWeekStart: new Date("2026-02-02T00:00:00.000Z"),
      weeklyGoal: { target: 5, weekStart: new Date("2026-02-02T00:00:00.000Z") },
      weeklyXpHistory: [],
    };

    const changed = ensureWeeklyXpWindow(user, new Date("2026-02-16T12:00:00.000Z"));

    expect(changed).toBe(true);
    expect(user.weeklyXp).toEqual([0, 0, 0, 0, 0, 0, 0]);
    expect(new Date(user.weeklyXpWeekStart).toISOString()).toBe("2026-02-16T00:00:00.000Z");
    expect(user.weeklyXpHistory).toHaveLength(1);
    expect(new Date(user.weeklyXpHistory[0].weekStart).toISOString()).toBe("2026-02-02T00:00:00.000Z");
    expect(user.weeklyXpHistory[0].xp).toEqual([10, 20, 30, 40, 50, 60, 70]);
  });

  it("keeps weekly xp when already in current week", () => {
    const weekStart = getUtcWeekStart(new Date("2026-02-18T12:00:00.000Z"));
    const user = {
      weeklyXp: [0, 0, 0, 0, 0, 60, 0],
      weeklyXpWeekStart: weekStart,
      weeklyGoal: { target: 5, weekStart },
      weeklyXpHistory: [],
    };

    const changed = ensureWeeklyXpWindow(user, new Date("2026-02-20T12:00:00.000Z"));

    expect(changed).toBe(false);
    expect(user.weeklyXp).toEqual([0, 0, 0, 0, 0, 60, 0]);
    expect(new Date(user.weeklyXpWeekStart).toISOString()).toBe("2026-02-16T00:00:00.000Z");
  });

  it("uses weeklyGoal weekStart as migration fallback", () => {
    const user = {
      weeklyXp: [0, 20, 0, 0, 0, 0, 0],
      weeklyXpWeekStart: null,
      weeklyGoal: { target: 5, weekStart: new Date("2026-02-16T00:00:00.000Z") },
      weeklyXpHistory: [],
    };

    const changed = ensureWeeklyXpWindow(user, new Date("2026-02-19T08:00:00.000Z"));

    expect(changed).toBe(false);
    expect(user.weeklyXp).toEqual([0, 20, 0, 0, 0, 0, 0]);
    expect(new Date(user.weeklyXpWeekStart).toISOString()).toBe("2026-02-16T00:00:00.000Z");
  });

  it("clears impossible future-day xp in current week (e.g. saturday on monday)", () => {
    const user = {
      // Sun..Sat layout
      weeklyXp: [0, 20, 0, 0, 0, 0, 60],
      weeklyXpWeekStart: new Date("2026-02-16T00:00:00.000Z"),
      weeklyGoal: { target: 5, weekStart: new Date("2026-02-16T00:00:00.000Z") },
      weeklyXpHistory: [],
    };

    const changed = ensureWeeklyXpWindow(user, new Date("2026-02-16T12:00:00.000Z"));

    expect(changed).toBe(true);
    expect(user.weeklyXp).toEqual([0, 20, 0, 0, 0, 0, 0]);
    expect(user.weeklyXpHistory).toHaveLength(1);
    expect(new Date(user.weeklyXpHistory[0].weekStart).toISOString()).toBe("2026-02-09T00:00:00.000Z");
    expect(user.weeklyXpHistory[0].xp).toEqual([0, 0, 0, 0, 0, 0, 60]);
  });

  it("reads last week xp from saved history", () => {
    const user = {
      weeklyXp: [0, 20, 0, 0, 0, 0, 0],
      weeklyXpWeekStart: new Date("2026-02-16T00:00:00.000Z"),
      weeklyGoal: { target: 5, weekStart: new Date("2026-02-16T00:00:00.000Z") },
      weeklyXpHistory: [
        {
          weekStart: new Date("2026-02-09T00:00:00.000Z"),
          xp: [0, 0, 10, 0, 20, 30, 0],
        },
      ],
    };

    const lastWeek = getWeeklyXpByWeekOffset(user, -1, new Date("2026-02-18T12:00:00.000Z"));

    expect(lastWeek).toEqual([0, 0, 10, 0, 20, 30, 0]);
  });
});
