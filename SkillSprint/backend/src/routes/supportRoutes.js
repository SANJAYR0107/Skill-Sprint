import express from "express";
import mongoose from "mongoose";
import SupportRequest from "../models/SupportRequest.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/status", (req, res) => {
  const mongoState = mongoose.connection.readyState;
  const mongoStatus =
    mongoState === 1 ? "connected" : mongoState === 2 ? "connecting" : "disconnected";
  return res.json({
    ok: true,
    api: "ok",
    db: mongoStatus,
    timestamp: new Date().toISOString(),
  });
});

router.post("/submit", authMiddleware, async (req, res) => {
  try {
    const { type = "contact", title = "", message = "", meta = {} } = req.body || {};
    if (!message || !message.trim()) {
      return res.status(400).json({ error: "Message is required" });
    }
    if (message.length > 2000) {
      return res.status(400).json({ error: "Message is too long" });
    }
    if (title.length > 120) {
      return res.status(400).json({ error: "Title is too long" });
    }
    const user = req.user || {};
    const request = await SupportRequest.create({
      userId: user.id,
      name: user.name || "",
      email: user.email || "",
      type,
      title,
      message: message.trim(),
      meta: typeof meta === "object" && meta ? meta : {},
    });
    return res.json({ ok: true, requestId: request._id });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

export default router;
