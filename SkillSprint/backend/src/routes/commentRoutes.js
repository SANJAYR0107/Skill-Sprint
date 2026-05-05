import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { listComments, createComment, flagComment } from "../controllers/commentController.js";
import { commentReadLimiter, commentWriteLimiter } from "../middleware/rateLimitProfiles.js";

const router = express.Router();

router.get("/:slug", commentReadLimiter, listComments);
router.post("/:slug", commentWriteLimiter, authMiddleware, createComment);
router.post("/flag/:id", commentWriteLimiter, authMiddleware, flagComment);

export default router;
