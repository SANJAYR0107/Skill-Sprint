import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { getAnalyticsSummary, trackEvent } from "../controllers/analyticsController.js";

const router = express.Router();

router.post("/events", authMiddleware, trackEvent);
router.get("/summary/:userId", authMiddleware, getAnalyticsSummary);

export default router;
