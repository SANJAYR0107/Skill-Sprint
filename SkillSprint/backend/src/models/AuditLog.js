import mongoose from "mongoose";

const auditLogSchema = new mongoose.Schema(
  {
    actorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, immutable: true },
    targetUserId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, immutable: true },
    action: { type: String, required: true, immutable: true },
    meta: { type: Object, default: {}, immutable: true },
    ipAddress: { type: String, default: "", immutable: true },
    requestId: { type: String, default: "", immutable: true },
    previousHash: { type: String, default: "", immutable: true },
    hash: { type: String, required: true, immutable: true, index: true },
  },
  { timestamps: true }
);

auditLogSchema.index({ createdAt: -1 });

const AuditLog = mongoose.model("AuditLog", auditLogSchema);

export default AuditLog;
