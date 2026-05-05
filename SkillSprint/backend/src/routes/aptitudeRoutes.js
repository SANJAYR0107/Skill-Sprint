import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import User from "../models/User.js";
import { logger } from "../utils/logger.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/history", async (req, res) => {
  try {
    const user = await User.findById(req.user?.id).select("aptitude").lean();
    if (!user) return res.status(404).json({ error: "User not found" });

    const history = Array.isArray(user.aptitude?.history) ? user.aptitude.history : [];
    const sortedHistory = [...history].sort(
      (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );

    return res.json({
      lastAttemptNumber: Number(user.aptitude?.lastAttemptNumber || 0),
      history: sortedHistory,
    });
  } catch (error) {
    logger.error("Aptitude history fetch failed", {
      component: "aptitudeRoutes",
      error: error?.message || String(error),
    });
    return res.status(500).json({ error: "Failed to fetch aptitude history" });
  }
});

router.post("/attempt", async (req, res) => {
  try {
    const {
      attemptNumber,
      totalQuestions,
      correctCount,
      wrongCount,
      scorePercent,
      mode,
      difficultyProfile,
      topicBreakdown,
      difficultyBreakdown,
    } = req.body || {};

    if (!Number.isFinite(attemptNumber) || attemptNumber <= 0) {
      return res.status(400).json({ error: "Valid attemptNumber is required" });
    }

    const user = await User.findById(req.user?.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    const entry = {
      attemptNumber: Math.floor(attemptNumber),
      totalQuestions: Number(totalQuestions || 0),
      correctCount: Number(correctCount || 0),
      wrongCount: Number(wrongCount || 0),
      scorePercent: Number(scorePercent || 0),
      mode: typeof mode === "string" && mode.trim() ? mode.trim() : "fresh",
      difficultyProfile:
        typeof difficultyProfile === "string" && difficultyProfile.trim()
          ? difficultyProfile.trim()
          : "Default",
      topicBreakdown: Array.isArray(topicBreakdown) ? topicBreakdown : [],
      difficultyBreakdown: Array.isArray(difficultyBreakdown) ? difficultyBreakdown : [],
      createdAt: new Date(),
    };

    user.aptitude = user.aptitude || { lastAttemptNumber: 0, history: [] };
    user.aptitude.lastAttemptNumber = Math.max(
      Number(user.aptitude.lastAttemptNumber || 0),
      entry.attemptNumber
    );
    user.aptitude.history = [entry, ...(user.aptitude.history || [])];

    await user.save();

    return res.status(201).json({
      message: "Aptitude attempt saved",
      lastAttemptNumber: user.aptitude.lastAttemptNumber,
      history: user.aptitude.history,
    });
  } catch (error) {
    logger.error("Aptitude attempt save failed", {
      component: "aptitudeRoutes",
      error: error?.message || String(error),
    });
    return res.status(500).json({ error: "Failed to save aptitude attempt" });
  }
});

export default router;
