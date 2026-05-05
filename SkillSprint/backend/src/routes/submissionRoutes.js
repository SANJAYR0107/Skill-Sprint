import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createSubmission,
  updateSubmission,
  listSubmissions,
  judgeSubmission,
  getJudgeJobStatus,
  listMistakeAnalyses,
  saveMistakeAnalysis,
} from "../controllers/submissionController.js";
import runnerGuard from "../middleware/runnerGuard.js";

const router = express.Router();

router.post("/", authMiddleware, createSubmission);
router.patch("/:submissionId", authMiddleware, updateSubmission);
router.post("/:submissionId/judge", authMiddleware, runnerGuard, judgeSubmission);
router.get("/judge-jobs/:jobId", authMiddleware, getJudgeJobStatus);
router.get("/:submissionId/analysis", authMiddleware, listMistakeAnalyses);
router.post("/:submissionId/analysis", authMiddleware, saveMistakeAnalysis);
router.get("/:userId", authMiddleware, listSubmissions);

export default router;
