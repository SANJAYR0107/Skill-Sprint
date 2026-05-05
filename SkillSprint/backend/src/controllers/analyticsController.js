import AnalyticsEvent from "../models/AnalyticsEvent.js";
import mongoose from "mongoose";

const ALLOWED_EVENTS = new Set([
  "problem_opened",
  "submission_run",
  "submission_judged",
  "hint_used",
  "abandon_problem",
  "session_completed",
]);

export const trackEvent = async (req, res) => {
  try {
    const userId = req.user?.id;
    const eventName = String(req.body?.eventName || "").trim().toLowerCase();
    if (!userId || !eventName) {
      return res.status(400).json({ error: "eventName is required." });
    }
    if (!ALLOWED_EVENTS.has(eventName)) {
      return res.status(400).json({ error: "Unsupported eventName." });
    }

    const sessionId = String(req.body?.sessionId || "").slice(0, 80);
    const page = String(req.body?.page || "").slice(0, 140);
    const payload = req.body?.payload && typeof req.body.payload === "object" ? req.body.payload : {};

    await AnalyticsEvent.create({
      userId,
      eventName,
      sessionId,
      page,
      payload,
    });

    return res.status(201).json({ ok: true });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getAnalyticsSummary = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) return res.status(400).json({ error: "userId is required." });
    if (req.user?.id !== userId) return res.status(403).json({ error: "Forbidden" });

    const sinceDays = Math.min(30, Math.max(1, Number(req.query?.days) || 14));
    const from = new Date(Date.now() - sinceDays * 24 * 60 * 60 * 1000);

    const [rows, total] = await Promise.all([
      AnalyticsEvent.aggregate([
        { $match: { userId: new mongoose.Types.ObjectId(userId), createdAt: { $gte: from } } },
        { $group: { _id: "$eventName", count: { $sum: 1 } } },
      ]),
      AnalyticsEvent.countDocuments({ userId, createdAt: { $gte: from } }),
    ]);

    const byEvent = Object.fromEntries(rows.map((row) => [row._id, row.count]));
    return res.json({
      totalEvents: total,
      sinceDays,
      byEvent,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
