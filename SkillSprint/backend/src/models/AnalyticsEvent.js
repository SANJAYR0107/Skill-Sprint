import mongoose from "mongoose";

const analyticsEventSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    eventName: { type: String, required: true, trim: true, lowercase: true },
    sessionId: { type: String, default: "", trim: true },
    page: { type: String, default: "", trim: true },
    payload: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

analyticsEventSchema.index({ userId: 1, eventName: 1, createdAt: -1 });
analyticsEventSchema.index({ createdAt: -1 });

const AnalyticsEvent = mongoose.model("AnalyticsEvent", analyticsEventSchema);

export default AnalyticsEvent;
