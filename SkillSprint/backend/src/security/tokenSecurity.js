import crypto from "crypto";

const REFRESH_TOKEN_SECRET_WEAK_VALUES = new Set([
  "",
  "change_me",
  "changeme",
  "default",
  "secret",
  "password",
  "test",
  "token",
]);

export const hasWeakRefreshTokenSecret = (value) => {
  const normalized = String(value || "").trim().toLowerCase();
  if (!normalized) return true;
  if (REFRESH_TOKEN_SECRET_WEAK_VALUES.has(normalized)) return true;
  return normalized.length < 32;
};

export const getRefreshTokenSecret = () => {
  const secret = String(process.env.REFRESH_TOKEN_SECRET || "").trim();
  if (hasWeakRefreshTokenSecret(secret)) {
    throw new Error(
      "REFRESH_TOKEN_SECRET is missing or weak. Use a random value with at least 32 characters."
    );
  }
  return secret;
};

export const hashRefreshToken = (token) => {
  // Store only an HMAC digest in DB so leaked DB rows cannot be replayed as valid refresh tokens.
  const secret = getRefreshTokenSecret();
  return crypto.createHmac("sha256", secret).update(String(token || "")).digest("hex");
};

export const generateRefreshToken = () => crypto.randomBytes(48).toString("hex");
