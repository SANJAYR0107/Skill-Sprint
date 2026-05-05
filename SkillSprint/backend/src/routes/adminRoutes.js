import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import requireMFA from "../middleware/requireMFA.js";
import User from "../models/User.js";
import Submission from "../models/Submission.js";
import AuditLog from "../models/AuditLog.js";
import { getRunnerHealth } from "../services/runnerHealth.js";
import { getJudgeQueueStats } from "../services/judgeQueue.js";
import { appendImmutableAuditLog } from "../services/auditTrail.js";
import mfaRoutes from "./mfaRoutes.js";

const router = express.Router();

router.use(authMiddleware);
router.use(roleMiddleware(["admin"]));
router.use("/mfa", mfaRoutes);
router.use(requireMFA);

router.get("/runner-health", async (req, res) => {
  try {
    const health = await getRunnerHealth();
    return res.json(health);
  } catch (error) {
    return res.status(500).json({ error: error.message || "Failed to get runner health." });
  }
});

router.get("/judge-queue", async (req, res) => {
  try {
    const queue = await getJudgeQueueStats();
    return res.json({ ok: true, queue });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Failed to get judge queue stats." });
  }
});

router.get("/users", async (req, res) => {
  try {
    const { query = "" } = req.query || {};
    const q = String(query || "").trim();
    const filter = q
      ? {
          $or: [
            { email: { $regex: q, $options: "i" } },
            { name: { $regex: q, $options: "i" } },
          ],
        }
      : {};

    const users = await User.find(filter)
      .select("name email role premium")
      .limit(20)
      .lean();
    return res.json({ users });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.get("/users/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId).lean();
    if (!user) return res.status(404).json({ error: "User not found" });

    const submissions = await Submission.find({ userId })
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    return res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        premium: user.premium || false,
        xp: user.xp || 0,
        streak: user.streak || 0,
        problemsAttempted: user.problemsAttempted || 0,
        problemsSolved: user.problemsSolved || 0,
        solvedProblemsCount: Array.isArray(user.solvedProblems) ? user.solvedProblems.length : 0,
        attemptsByProblemCount: Array.isArray(user.attemptsByProblem) ? user.attemptsByProblem.length : 0,
        skills: user.skills || [],
        refreshTokensCount: Array.isArray(user.refreshTokens) ? user.refreshTokens.length : 0,
      },
      submissions,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.get("/audit", async (req, res) => {
  try {
    const { userId } = req.query || {};
    const query = userId ? { targetUserId: userId } : {};
    const logs = await AuditLog.find(query)
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
    return res.json({ logs });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.post("/users/:userId/rebuild-solved", async (req, res) => {
  try {
    const { userId } = req.params;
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

    await appendImmutableAuditLog({
      actorId: req.user?.id,
      targetUserId: user._id,
      action: "rebuild_solved",
      meta: { solvedCount: user.solvedProblems.length },
      ipAddress: req.ip,
      requestId: req.id,
    });

    return res.json({ ok: true, solvedProblems: user.solvedProblems || [] });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.post("/users/:userId/reset-progress", async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.xp = 0;
    user.streak = 0;
    user.loginStreak = 0;
    user.lastLoginAt = null;
    user.streakSaves = 1;
    user.lastStreakSaveAt = null;
    user.dailyChallengeStreak = 0;
    user.lastDailyChallengeAt = null;
    user.dailyChallengeHistory = [];
    user.weeklyGoal = { target: 5, weekStart: null };
    user.problemsAttempted = 0;
    user.problemsSolved = 0;
    user.attemptsByProblem = [];
    user.solvedProblems = [];
    user.skills = [];
    user.dailySolved = [0, 0, 0, 0, 0, 0, 0];
    user.weeklyXp = [0, 0, 0, 0, 0, 0, 0];
    user.weeklyXpWeekStart = null;
    user.weeklyXpHistory = [];
    user.lastSolvedAt = null;
    user.planner = { days: [] };
    user.courses = [];
    user.adaptive = { overallRating: 1200, kFactor: 24, targetLower: 0.6, targetUpper: 0.75, topics: [] };

    await user.save();

    await appendImmutableAuditLog({
      actorId: req.user?.id,
      targetUserId: user._id,
      action: "reset_progress",
      meta: {},
      ipAddress: req.ip,
      requestId: req.id,
    });

    return res.json({ ok: true });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

export default router;
