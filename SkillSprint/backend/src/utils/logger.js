import crypto from "crypto";

const LEVEL_PRIORITY = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
  fatal: 50,
};

const SENSITIVE_FIELDS = new Set([
  "password",
  "token",
  "refreshtoken",
  "apikey",
  "authorization",
  "cookie",
  "set-cookie",
  "secret",
  "jwt",
  "access_token",
  "refresh_token",
]);

const DEFAULT_LEVEL = "info";

const normalizeLevel = (value) => {
  const normalized = String(value || DEFAULT_LEVEL).trim().toLowerCase();
  if (Object.hasOwn(LEVEL_PRIORITY, normalized)) return normalized;
  return DEFAULT_LEVEL;
};

const ACTIVE_LEVEL = normalizeLevel(process.env.LOG_LEVEL);

const shouldLog = (level) => LEVEL_PRIORITY[level] >= LEVEL_PRIORITY[ACTIVE_LEVEL];

const isPlainObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const maskString = (value) => {
  const raw = String(value);
  if (raw.length <= 8) return "***REDACTED***";
  return `${raw.slice(0, 4)}...${raw.slice(-2)}`;
};

const redact = (key, value) => {
  if (SENSITIVE_FIELDS.has(String(key).toLowerCase())) return "***REDACTED***";
  if (typeof value === "string") return value;
  return value;
};

const sanitizeObject = (value, depth = 0, maxDepth = 6) => {
  if (depth > maxDepth) return "[MaxDepth]";
  if (value === null || value === undefined) return value;
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return value;
  if (Array.isArray(value)) return value.map((item) => sanitizeObject(item, depth + 1, maxDepth));
  if (!isPlainObject(value)) return String(value);

  const output = {};
  for (const [key, item] of Object.entries(value)) {
    const redacted = redact(key, item);
    if (redacted === "***REDACTED***") {
      output[key] = typeof item === "string" ? maskString(item) : "***REDACTED***";
      continue;
    }
    output[key] = sanitizeObject(item, depth + 1, maxDepth);
  }
  return output;
};

const emit = (level, message, meta = {}) => {
  if (!shouldLog(level)) return;
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...sanitizeObject(meta),
  };
  process.stdout.write(`${JSON.stringify(entry)}\n`);
};

export const generateRequestId = () => {
  if (typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
};

export const logger = {
  debug: (message, meta) => emit("debug", message, meta),
  info: (message, meta) => emit("info", message, meta),
  warn: (message, meta) => emit("warn", message, meta),
  error: (message, meta) => emit("error", message, meta),
  fatal: (message, meta) => emit("fatal", message, meta),
};

export const sanitizeForLogs = (value) => sanitizeObject(value);
