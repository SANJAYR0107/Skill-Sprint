import express from "express";
import { runMockCode, runMockSingle } from "../controllers/mockController.js";
import runnerGuard from "../middleware/runnerGuard.js";

const router = express.Router();

router.post("/run", runnerGuard, runMockCode);
router.post("/run-once", runnerGuard, runMockSingle);

export default router;
