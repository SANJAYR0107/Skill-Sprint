import User from "../models/User.js";
import Submission from "../models/Submission.js";
import {
  ensureSkills,
  computeAccuracy,
  computeLevel,
  applySolvedProblem,
  getProblemXp,
  updateLoginStreak,
  updateDailyChallengeStreak,
  getUtcWeekStart,
  toUtcDateString,
  ensureWeeklyXpWindow,
  getWeeklyXpByWeekOffset,
} from "../services/statsService.js";
import {
  ensureAdaptiveProfile,
  recommendAdaptiveProblems,
} from "../services/adaptiveDifficulty.js";

const ensureSelf = (req, res, userId) => {
  if (!userId) {
    res.status(400).json({ error: "userId is required" });
    return false;
  }
  if (req.user?.id !== userId) {
    res.status(403).json({ error: "Forbidden" });
    return false;
  }
  return true;
};

const missionRewards = {
  login_today: 10,
  solve_today: 15,
  two_passes: 20,
};

const getMissionSnapshot = async (user) => {
  const today = toUtcDateString(new Date());
  const loginToday = Boolean(user.lastLoginAt) && toUtcDateString(user.lastLoginAt) === today;

  const dayStart = new Date(`${today}T00:00:00.000Z`);
  const dayEnd = new Date(`${today}T23:59:59.999Z`);
  const passedToday = await Submission.countDocuments({
    userId: user._id,
    type: "submit",
    status: "passed",
    createdAt: { $gte: dayStart, $lte: dayEnd },
  });

  const claimedToday = (user.missionClaims || [])
    .filter((item) => item?.date === today)
    .map((item) => item.missionId);
  const bonusXpToday = (user.missionClaims || [])
    .filter((item) => item?.date === today)
    .reduce((sum, item) => sum + (Number(item.xp) || 0), 0);

  return {
    today,
    claimedToday,
    bonusXpToday,
    progress: {
      loginToday,
      passedToday,
    },
  };
};

export const getLeaderboard = async (req, res) => {
  try {
    const skillFilter = req.query.skill && req.query.skill !== "All" ? req.query.skill : null;
    const users = await User.find({}, "name xp problemsSolved streak skills solvedProblems")
      .sort({ xp: -1, problemsSolved: -1, streak: -1 })
      .lean();

    const filtered = users.filter((user) => {
      if (!skillFilter) return true;
      return user.skills?.some((skill) => skill.name === skillFilter);
    });

    const rows = filtered.map((user, index) => {
      const solvedCount =
        Array.isArray(user.solvedProblems) && user.solvedProblems.length > 0
          ? new Set(user.solvedProblems).size
          : user.problemsSolved || 0;
      return {
      rank: index + 1,
      user: user.name,
      xp: user.xp || 0,
      solved: solvedCount,
      streak: user.streak || 0,
      badge:
        index === 0
          ? "Top 1%"
          : user.streak >= 7
          ? "7-day streak"
          : user.problemsSolved >= 50
          ? "Fast Solver"
          : "",
    };
    });

    return res.json({ rows });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getProgress = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!ensureSelf(req, res, userId)) {
      return;
    }
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const touched = updateLoginStreak(user);
    const weeklyTouched = ensureWeeklyXpWindow(user, new Date());
    if (touched || weeklyTouched) {
      await user.save();
    }

    const skills = ensureSkills(user).map((skill) => {
      const accuracy = computeAccuracy(skill.solved, skill.attempted);
      const level = computeLevel(accuracy, skill.solved);
      return { ...skill, accuracy, level };
    });

    const attempted = user.problemsAttempted || 0;
    const solved =
      Array.isArray(user.solvedProblems) && user.solvedProblems.length > 0
        ? new Set(user.solvedProblems).size
        : user.problemsSolved || 0;
    const accuracy = computeAccuracy(solved, attempted);
    const adaptive = ensureAdaptiveProfile(user);

    return res.json({
      xp: user.xp || 0,
      streak: user.loginStreak || 0,
      lastLoginAt: user.lastLoginAt || null,
      attempted,
      solved,
      accuracy,
      attemptsByProblem: user.attemptsByProblem || [],
      skills,
      dailySolved: user.dailySolved || [0, 0, 0, 0, 0, 0, 0],
      weeklyXp: user.weeklyXp || [0, 0, 0, 0, 0, 0, 0],
      weeklyXpCurrent: getWeeklyXpByWeekOffset(user, 0),
      weeklyXpLast: getWeeklyXpByWeekOffset(user, -1),
      planner: user.planner || null,
      adaptive: {
        overallRating: adaptive.overallRating,
        targetBand: {
          lower: adaptive.targetLower,
          upper: adaptive.targetUpper,
        },
        topics: adaptive.topics || [],
      },
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getAdaptiveProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!ensureSelf(req, res, userId)) return;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const adaptive = ensureAdaptiveProfile(user);
    return res.json({
      adaptive: {
        overallRating: adaptive.overallRating,
        kFactor: adaptive.kFactor,
        targetBand: { lower: adaptive.targetLower, upper: adaptive.targetUpper },
        topics: adaptive.topics || [],
        lastUpdatedAt: adaptive.lastUpdatedAt || null,
      },
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getAdaptiveRecommendations = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!ensureSelf(req, res, userId)) return;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const topics = String(req.query?.topics || "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    const difficulty = String(req.query?.difficulty || "all");
    const limit = Number(req.query?.limit || 8);
    const solvedSet = new Set(Array.isArray(user.solvedProblems) ? user.solvedProblems : []);
    const attemptedSet = new Set(
      (Array.isArray(user.attemptsByProblem) ? user.attemptsByProblem : [])
        .map((item) => item.slug)
        .filter(Boolean)
    );

    const recommendations = recommendAdaptiveProblems({
      user,
      solvedSet,
      attemptedSet,
      limit,
      topicFilter: topics,
      difficultyFilter: difficulty,
    });

    const adaptive = ensureAdaptiveProfile(user);
    return res.json({
      recommendations,
      adaptive: {
        overallRating: adaptive.overallRating,
        targetBand: { lower: adaptive.targetLower, upper: adaptive.targetUpper },
      },
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getSummary = async (req, res) => {
  try {
    const { userId } = req.params;
    if (req.user?.id !== userId) {
      return res.status(403).json({ error: "Forbidden" });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const touched = updateLoginStreak(user);
    const weeklyTouched = ensureWeeklyXpWindow(user, new Date());
    if (touched || weeklyTouched) {
      await user.save();
    }

    const weekStart = getUtcWeekStart(new Date());
    if (!user.weeklyGoal?.weekStart || new Date(user.weeklyGoal.weekStart).getTime() !== weekStart.getTime()) {
      user.weeklyGoal = {
        target: user.weeklyGoal?.target || 5,
        weekStart,
      };
      await user.save();
    }

    const passedSubmissions = await Submission.find({
      userId,
      type: "submit",
      status: "passed",
    })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    const allSubmissions = await Submission.find({
      userId,
      type: "submit",
    })
      .sort({ createdAt: -1 })
      .limit(200)
      .lean();

    const testsPassedTotal = passedSubmissions.length;

    const rankingMap = new Map();
    passedSubmissions.forEach((item) => {
      if (!item.problemSlug) return;
      if (rankingMap.has(item.problemSlug)) return;
      const points = getProblemXp(item.difficulty || "Easy");
      rankingMap.set(item.problemSlug, {
        problemSlug: item.problemSlug,
        problemTitle: item.problemTitle,
        difficulty: item.difficulty || "Easy",
        points,
        submittedAt: item.createdAt,
      });
    });
    const rankingPoints = Array.from(rankingMap.values());
    const totalPoints = rankingPoints.reduce((sum, item) => sum + item.points, 0);

    const solvedMap = new Map();
    passedSubmissions.forEach((item) => {
      if (!item.problemSlug) return;
      if (solvedMap.has(item.problemSlug)) return;
      solvedMap.set(item.problemSlug, {
        problemSlug: item.problemSlug,
        problemTitle: item.problemTitle,
        difficulty: item.difficulty || "Easy",
        submittedAt: item.createdAt,
      });
    });
    const solvedProblems = Array.from(solvedMap.values());
    const testsPassedUnique = solvedProblems.length;

    const weeklySolvedSet = new Set();
    passedSubmissions.forEach((item) => {
      const createdAt = item.createdAt ? new Date(item.createdAt) : null;
      if (createdAt && createdAt >= weekStart && item.problemSlug) {
        weeklySolvedSet.add(item.problemSlug);
      }
    });

    const submissionAttempts = new Map();
    allSubmissions.forEach((item) => {
      if (!item.problemSlug) return;
      const entry = submissionAttempts.get(item.problemSlug) || {
        problemSlug: item.problemSlug,
        problemTitle: item.problemTitle,
        passed: 0,
        failed: 0,
      };
      if (item.status === "passed") {
        entry.passed += 1;
      } else {
        entry.failed += 1;
      }
      submissionAttempts.set(item.problemSlug, entry);
    });

    const attemptCountMap = new Map();
    const attemptCounts = Array.isArray(user.attemptsByProblem) ? user.attemptsByProblem : [];
    attemptCounts.forEach((item) => {
      if (!item?.slug) return;
      attemptCountMap.set(item.slug, item.count || 0);
    });

    // Normalize attempts so UI numbers stay coherent while preserving reset behavior:
    // only problems in attemptsByProblem should appear in Attempts panel.
    const attempts = Array.from(attemptCountMap.keys()).map((slug) => {
      const meta = submissionAttempts.get(slug) || {};
      const totalRaw = attemptCountMap.get(slug);
      const total = Math.max(0, Number(totalRaw) || 0);
      const passed = Math.min(total, Math.max(0, meta.passed || 0));
      const failed = Math.max(0, total - passed);

      return {
        problemSlug: slug,
        problemTitle: meta.problemTitle || slug,
        total,
        passed,
        failed,
      };
    });
    const attemptsTotal = attempts.reduce((sum, item) => sum + (item.total || 0), 0);

    const solvedCount = solvedProblems.length;
    const missions = await getMissionSnapshot(user);
    const badges = [
      {
        id: "first_solve",
        label: "First Solve",
        description: "Solved your first problem.",
        earned: solvedCount >= 1,
      },
      {
        id: "solve_10",
        label: "Problem Solver",
        description: "Solved 10 problems.",
        earned: solvedCount >= 10,
      },
      {
        id: "streak_7",
        label: "7-Day Streak",
        description: "Logged in for 7 days in a row.",
        earned: (user.loginStreak || 0) >= 7,
      },
    ];

    return res.json({
      testsPassedTotal,
      testsPassedUnique,
      passedSubmissions: passedSubmissions.map((item) => ({
        problemSlug: item.problemSlug,
        problemTitle: item.problemTitle,
        passedCount: item.passedCount || 0,
        totalCount: item.totalCount || 0,
        createdAt: item.createdAt,
      })),
      solvedProblems,
      attempts: {
        total: attemptsTotal,
        problems: attempts,
      },
      badges,
      weeklyGoal: {
        target: user.weeklyGoal?.target || 5,
        weekStart,
        solved: weeklySolvedSet.size,
      },
      streakSave: {
        available: user.streakSaves || 0,
        lastUsedAt: user.lastStreakSaveAt || null,
      },
      login: {
        streak: user.loginStreak || 0,
        lastLoginAt: user.lastLoginAt || null,
      },
      ranking: {
        totalPoints,
        problems: rankingPoints,
      },
      dailyChallenge: {
        streak: user.dailyChallengeStreak || 0,
        lastCompletedAt: user.lastDailyChallengeAt || null,
      },
      missions: {
        claimedToday: missions.claimedToday,
        bonusXpToday: missions.bonusXpToday,
        progress: missions.progress,
      },
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const recordAttempt = async (req, res) => {
  try {
    const { userId, slug } = req.body || {};
    if (!userId || !slug) {
      return res.status(400).json({ error: "userId and slug are required" });
    }
    if (!ensureSelf(req, res, userId)) {
      return;
    }
    const cleanSlug = typeof slug === "string" ? slug.trim() : "";
    if (!cleanSlug) {
      return res.status(400).json({ error: "slug is required" });
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    user.problemsAttempted = (user.problemsAttempted || 0) + 1;
    const attempts = user.attemptsByProblem || [];
    const entry = attempts.find((item) => item.slug === cleanSlug);
    if (entry) {
      entry.count = (entry.count || 0) + 1;
    } else {
      attempts.push({ slug: cleanSlug, count: 1 });
    }
    user.attemptsByProblem = attempts;

    await user.save();
    return res.json({ ok: true, attemptsByProblem: user.attemptsByProblem });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const recordTestRun = async (req, res) => {
  try {
    const { userId, passed, skill = "DSA", difficulty = "Easy", slug } = req.body || {};

    if (!ensureSelf(req, res, userId)) {
      return;
    }
    const cleanSlug = typeof slug === "string" ? slug.trim() : "";
    if (!cleanSlug) {
      return res.status(400).json({ error: "slug is required" });
    }
    if (typeof passed !== "boolean") {
      return res.status(400).json({ error: "passed must be boolean" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    if (passed) {
      const hasPassedSubmission = await Submission.exists({
        userId,
        problemSlug: cleanSlug,
        type: "submit",
        status: "passed",
      });
      if (!hasPassedSubmission) {
        return res.status(400).json({ error: "No passed submission found for this problem." });
      }
    }

    applySolvedProblem(user, { passed, skill, difficulty, slug: cleanSlug });

    await user.save();

    return res.json({
      ok: true,
      solvedProblems: user.solvedProblems || [],
      problemsSolved: user.problemsSolved || 0,
      xp: user.xp || 0,
      streak: user.streak || 0,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const rebuildSolvedFromSubmissions = async (req, res) => {
  try {
    const { userId } = req.params;
    if (req.user?.id !== userId) {
      return res.status(403).json({ error: "Forbidden" });
    }
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const submissions = await Submission.find({
      userId,
      type: "submit",
      status: "passed",
    })
      .select("problemSlug")
      .lean();

    const solvedSet = new Set();
    submissions.forEach((item) => {
      if (item.problemSlug) solvedSet.add(item.problemSlug);
    });

    user.solvedProblems = Array.from(solvedSet);
    user.problemsSolved = user.solvedProblems.length;
    await user.save();

    return res.json({ solvedProblems: user.solvedProblems || [] });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getSolvedProblems = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!ensureSelf(req, res, userId)) {
      return;
    }
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    const { page = "1", limit = "20" } = req.query || {};
    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(100, Math.max(1, Number(limit) || 20));
    const solved = Array.isArray(user.solvedProblems) ? user.solvedProblems : [];
    const total = solved.length;
    const slice = solved.slice((pageNum - 1) * limitNum, pageNum * limitNum);
    return res.json({
      solvedProblems: slice,
      page: pageNum,
      limit: limitNum,
      total,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const syncSolvedProblems = async (req, res) => {
  try {
    const { userId } = req.params;
    const { solvedProblems = [] } = req.body || {};
    if (!ensureSelf(req, res, userId)) {
      return;
    }
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const merged = new Set(user.solvedProblems || []);
    if (Array.isArray(solvedProblems)) {
      solvedProblems.forEach((slug) => {
        if (typeof slug === "string" && slug.trim()) {
          merged.add(slug.trim());
        }
      });
    }

    user.solvedProblems = Array.from(merged);
    await user.save();

    return res.json({ solvedProblems: user.solvedProblems || [] });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getPlanner = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!ensureSelf(req, res, userId)) {
      return;
    }
    const user = await User.findById(userId).lean();

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.json({ planner: user.planner || null });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const savePlanner = async (req, res) => {
  try {
    const { userId } = req.params;
    const { planner } = req.body || {};

    if (!ensureSelf(req, res, userId)) {
      return;
    }
    if (!planner) {
      return res.status(400).json({ error: "planner is required" });
    }
    if (Array.isArray(planner.days) && planner.days.length > 60) {
      return res.status(400).json({ error: "planner days limit exceeded" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    user.planner = {
      ...planner,
      createdAt: new Date(),
    };

    await user.save();
    return res.json({ ok: true });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const completePlannerItem = async (req, res) => {
  try {
    const { userId } = req.params;
    const { dayIndex, type, index } = req.body || {};

    if (!ensureSelf(req, res, userId)) {
      return;
    }
    if (dayIndex == null || !type || index == null) {
      return res.status(400).json({ error: "dayIndex, type, index are required" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    if (!user.planner || !Array.isArray(user.planner.days)) {
      return res.status(400).json({ error: "Planner not found" });
    }

    const day = user.planner.days[dayIndex];
    if (!day) {
      return res.status(404).json({ error: "Day not found" });
    }

    if (type === "problem") {
      const problem = day.problems?.[index];
      if (!problem) return res.status(404).json({ error: "Problem not found" });
      if (!problem.completed) {
        problem.completed = true;
        // No XP or stats updates on manual completion.
      }
    } else if (type === "task") {
      const task = day.tasks?.[index];
      if (!task) return res.status(404).json({ error: "Task not found" });
      if (!task.completed) {
        task.completed = true;
        // No XP or stats updates on manual completion.
      }
    } else {
      return res.status(400).json({ error: "Invalid type" });
    }

    await user.save();

    return res.json({ ok: true, planner: user.planner });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const resetAttempts = async (req, res) => {
  try {
    const { userId } = req.params;
    const { slug } = req.body || {};
    if (req.user?.id !== userId) {
      return res.status(403).json({ error: "Forbidden" });
    }
    if (!slug) {
      return res.status(400).json({ error: "slug is required" });
    }
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.attemptsByProblem = (user.attemptsByProblem || []).filter((item) => item.slug !== slug);
    await user.save();
    return res.json({ ok: true, attemptsByProblem: user.attemptsByProblem || [] });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const completeDailyChallenge = async (req, res) => {
  try {
    const { userId } = req.params;
    const { slug } = req.body || {};
    if (req.user?.id !== userId) {
      return res.status(403).json({ error: "Forbidden" });
    }
    if (!slug) {
      return res.status(400).json({ error: "slug is required" });
    }
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const result = updateDailyChallengeStreak(user, slug, new Date());
    if (result.updated) {
      await user.save();
    }

    return res.json({
      ok: true,
      streak: user.dailyChallengeStreak || 0,
      lastCompletedAt: user.lastDailyChallengeAt || null,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const updateWeeklyGoal = async (req, res) => {
  try {
    const { userId } = req.params;
    if (req.user?.id !== userId) {
      return res.status(403).json({ error: "Forbidden" });
    }
    const { target } = req.body || {};
    const goal = Number(target);
    if (!Number.isFinite(goal) || goal < 1 || goal > 50) {
      return res.status(400).json({ error: "Target must be between 1 and 50" });
    }
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const weekStart = getUtcWeekStart(new Date());
    user.weeklyGoal = { target: goal, weekStart };
    await user.save();
    return res.json({ ok: true, weeklyGoal: user.weeklyGoal });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const useStreakSave = async (req, res) => {
  try {
    const { userId } = req.params;
    if (req.user?.id !== userId) {
      return res.status(403).json({ error: "Forbidden" });
    }
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    if (!user.streakSaves || user.streakSaves < 1) {
      return res.status(400).json({ error: "No streak saves available" });
    }

    const now = new Date();
    const last = user.lastLoginAt ? new Date(user.lastLoginAt) : null;
    if (!last) {
      return res.status(400).json({ error: "No streak to save yet" });
    }

    const lastDate = toUtcDateString(last);
    const todayDate = toUtcDateString(now);
    if (lastDate === todayDate) {
      return res.status(400).json({ error: "Streak is already active today" });
    }

    const yesterday = new Date(now);
    yesterday.setUTCDate(yesterday.getUTCDate() - 1);
    const yesterdayDate = toUtcDateString(yesterday);
    if (lastDate === yesterdayDate) {
      return res.status(400).json({ error: "Streak does not need saving" });
    }

    user.streakSaves -= 1;
    user.lastStreakSaveAt = now;
    user.lastLoginAt = now;
    user.loginStreak = user.loginStreak || 1;
    await user.save();

    return res.json({
      ok: true,
      loginStreak: user.loginStreak,
      streakSaves: user.streakSaves,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const claimMission = async (req, res) => {
  try {
    const { userId } = req.params;
    const { missionId } = req.body || {};
    if (req.user?.id !== userId) {
      return res.status(403).json({ error: "Forbidden" });
    }
    if (!missionId || !Object.prototype.hasOwnProperty.call(missionRewards, missionId)) {
      return res.status(400).json({ error: "Invalid missionId" });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const missions = await getMissionSnapshot(user);
    if (missions.claimedToday.includes(missionId)) {
      return res.status(400).json({ error: "Mission already claimed today" });
    }

    const isCompleted =
      missionId === "login_today"
        ? missions.progress.loginToday
        : missionId === "solve_today"
        ? missions.progress.passedToday >= 1
        : missions.progress.passedToday >= 2;

    if (!isCompleted) {
      return res.status(400).json({ error: "Mission not completed yet" });
    }

    const xp = missionRewards[missionId];
    user.xp = (user.xp || 0) + xp;
    const existingClaims = Array.isArray(user.missionClaims) ? user.missionClaims : [];
    user.missionClaims = [
      ...existingClaims,
      {
        date: missions.today,
        missionId,
        xp,
        claimedAt: new Date(),
      },
    ].slice(-120);
    await user.save();

    const updated = await getMissionSnapshot(user);
    return res.json({
      ok: true,
      xp: user.xp || 0,
      missions: {
        claimedToday: updated.claimedToday,
        bonusXpToday: updated.bonusXpToday,
        progress: updated.progress,
      },
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
