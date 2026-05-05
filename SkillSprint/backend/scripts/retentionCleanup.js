import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../src/config/db.js";
import AuditLog from "../src/models/AuditLog.js";
import AnalyticsEvent from "../src/models/AnalyticsEvent.js";
import Comment from "../src/models/Comment.js";

dotenv.config();

const DEFAULT_RETENTION_DAYS = 180;

const parseDays = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

const run = async () => {
  const retentionDays = parseDays(process.env.DATA_RETENTION_DAYS, DEFAULT_RETENTION_DAYS);
  const keepCommentsDays = parseDays(
    process.env.DATA_RETENTION_COMMENTS_DAYS,
    retentionDays
  );
  const cutoff = new Date(Date.now() - retentionDays * 24 * 60 * 60 * 1000);
  const commentCutoff = new Date(Date.now() - keepCommentsDays * 24 * 60 * 60 * 1000);

  await connectDB();

  try {
    // Keep operational/behavioral logs bounded so old telemetry is not retained indefinitely.
    const [auditResult, analyticsResult, commentResult] = await Promise.all([
      AuditLog.deleteMany({ createdAt: { $lt: cutoff } }),
      AnalyticsEvent.deleteMany({ createdAt: { $lt: cutoff } }),
      Comment.deleteMany({ createdAt: { $lt: commentCutoff }, status: "flagged" }),
    ]);

    console.log("Retention cleanup completed:", {
      retentionDays,
      keepCommentsDays,
      deletedAuditLogs: auditResult.deletedCount || 0,
      deletedAnalyticsEvents: analyticsResult.deletedCount || 0,
      deletedFlaggedComments: commentResult.deletedCount || 0,
    });
  } finally {
    await mongoose.disconnect();
  }
};

run().catch((error) => {
  console.error("Retention cleanup failed:", error?.message || error);
  process.exit(1);
});
