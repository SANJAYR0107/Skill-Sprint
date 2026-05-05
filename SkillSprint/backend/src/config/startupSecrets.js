import { hasWeakRefreshTokenSecret } from "../security/tokenSecurity.js";
import { logger } from "../utils/logger.js";

const WEAK_DEFAULTS = new Set([
  "",
  "change_me",
  "changeme",
  "default",
  "secret",
  "password",
  "test",
  "jwt_secret",
]);

const isWeakSecret = (value, minLength = 24) => {
  const normalized = String(value || "").trim();
  if (!normalized) return true;
  if (WEAK_DEFAULTS.has(normalized.toLowerCase())) return true;
  return normalized.length < minLength;
};

const shouldRequireJudgeSecret = () => {
  const mode = String(process.env.RUNNER_MODE || "").toLowerCase();
  return mode === "remote" || mode === "sandbox";
};

/**
 * Strict production environment validation.
 * Fails hard if any critical requirement is not met.
 * MUST be called during server startup before accepting connections.
 */
export const validateStartupSecrets = () => {
  const failures = [];
  const isProduction = process.env.NODE_ENV === "production";

  // === CRITICAL: Environment Mode Enforcement ===
  if (isProduction) {
    if (process.env.NODE_ENV !== "production") {
      failures.push("NODE_ENV must be explicitly 'production' in production.");
    }
    if (process.env.RUNNER_MODE !== "remote") {
      failures.push(
        "RUNNER_MODE must be 'remote' in production (Judge isolation required). Use RUNNER_STARTUP_STRICT=true."
      );
    }
  }

  // === CRITICAL: Secret Strength ===
  if (isWeakSecret(process.env.JWT_SECRET, 32)) {
    failures.push("JWT_SECRET missing or weak (min 32 chars, no default placeholders).");
  }
  if (hasWeakRefreshTokenSecret(process.env.REFRESH_TOKEN_SECRET)) {
    failures.push("REFRESH_TOKEN_SECRET missing or weak (min 32 chars, no default placeholders).");
  }
  if (shouldRequireJudgeSecret() && isWeakSecret(process.env.JUDGE_API_KEY, 32)) {
    failures.push(
      "JUDGE_API_KEY missing or weak for remote sandbox mode (min 32 chars, no default placeholders)."
    );
  }

  // === CRITICAL: Database Connectivity ===
  const mongoUri = String(process.env.MONGO_URI || "").trim();
  if (!mongoUri) {
    failures.push("MONGO_URI missing. Database connection will fail.");
  }

  const redisUrl = String(process.env.REDIS_URL || "").trim();
  if (!redisUrl && process.env.RUNNER_MODE === "remote") {
    failures.push("REDIS_URL missing for remote mode. Job queue will fail.");
  }

  // === IMPORTANT: Email Configuration ===
  const emailUser = String(process.env.EMAIL_USER || "").trim();
  if (!emailUser || !emailUser.includes("@")) {
    failures.push("EMAIL_USER missing or invalid for OTP email delivery.");
  }
  if (isWeakSecret(process.env.EMAIL_PASS, 12)) {
    failures.push("EMAIL_PASS missing or weak for OTP email delivery.");
  }

  return failures;
};

/**
 * Fatal startup validation: logs all failures and exits if any exist.
 * Call this in server entry point before binding to port.
 */
export const enforceStartupSecrets = () => {
  const failures = validateStartupSecrets();
  if (failures.length > 0) {
    logger.fatal("Production startup requirements not met", {
      component: "startupSecrets",
      failures,
      failureCount: failures.length,
    });
    process.exit(1);
  }
};
