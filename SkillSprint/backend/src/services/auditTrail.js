import crypto from "crypto";
import AuditLog from "../models/AuditLog.js";

const safeJson = (value) => {
  try {
    return JSON.stringify(value || {});
  } catch {
    return "{}";
  }
};

const digest = (input) => crypto.createHash("sha256").update(input).digest("hex");

export const appendImmutableAuditLog = async ({
  actorId,
  targetUserId,
  action,
  meta = {},
  ipAddress = "",
  requestId = "",
}) => {
  const latest = await AuditLog.findOne().sort({ createdAt: -1 }).select("hash").lean();
  const previousHash = latest?.hash || "";
  const timestamp = new Date().toISOString();
  const canonical = [
    timestamp,
    String(actorId || ""),
    String(targetUserId || ""),
    String(action || ""),
    safeJson(meta),
    String(ipAddress || ""),
    String(requestId || ""),
    previousHash,
  ].join("|");

  const hash = digest(canonical);
  return AuditLog.create({
    actorId,
    targetUserId,
    action,
    meta,
    ipAddress: String(ipAddress || ""),
    requestId: String(requestId || ""),
    previousHash,
    hash,
  });
};
