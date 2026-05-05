import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  getMyExperimentConfig,
  trackExperimentExposure,
} from "../controllers/experimentController.js";

const router = express.Router();

router.get("/me", authMiddleware, getMyExperimentConfig);
router.post("/exposure", authMiddleware, trackExperimentExposure);

export default router;

