import express from "express";
import {
  getLeaderboard,
  getProgress,
  recordAttempt,
  recordTestRun,
  getPlanner,
  savePlanner,
  completePlannerItem,
  getSolvedProblems,
  syncSolvedProblems,
  rebuildSolvedFromSubmissions,
  getSummary,
  updateWeeklyGoal,
  useStreakSave,
  resetAttempts,
  completeDailyChallenge,
  claimMission,
  getAdaptiveProfile,
  getAdaptiveRecommendations,
} from "../controllers/statsController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/leaderboard", getLeaderboard);
router.get("/progress/:userId", authMiddleware, getProgress);
router.get("/summary/:userId", authMiddleware, getSummary);
router.post("/record-attempt", authMiddleware, recordAttempt);
router.post("/record-test", authMiddleware, recordTestRun);
router.get("/solved/:userId", authMiddleware, getSolvedProblems);
router.post("/solved/:userId/sync", authMiddleware, syncSolvedProblems);
router.post("/solved/:userId/rebuild", authMiddleware, rebuildSolvedFromSubmissions);
router.get("/planner/:userId", authMiddleware, getPlanner);
router.post("/planner/:userId", authMiddleware, savePlanner);
router.post("/planner/:userId/complete", authMiddleware, completePlannerItem);
router.post("/weekly-goal/:userId", authMiddleware, updateWeeklyGoal);
router.post("/streak-save/:userId", authMiddleware, useStreakSave);
router.post("/attempts/:userId/reset", authMiddleware, resetAttempts);
router.post("/daily-challenge/:userId/complete", authMiddleware, completeDailyChallenge);
router.post("/missions/:userId/claim", authMiddleware, claimMission);
router.get("/adaptive/:userId", authMiddleware, getAdaptiveProfile);
router.get("/adaptive/:userId/recommendations", authMiddleware, getAdaptiveRecommendations);

export default router;
