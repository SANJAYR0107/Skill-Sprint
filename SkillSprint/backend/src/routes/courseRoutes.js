import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { listCourses, getCourse, completeLesson, incompleteLesson } from "../controllers/courseController.js";

const router = express.Router();

router.get("/", authMiddleware, listCourses);
router.get("/:slug", authMiddleware, getCourse);
router.post("/:slug/complete", authMiddleware, completeLesson);
router.post("/:slug/incomplete", authMiddleware, incompleteLesson);

export default router;
