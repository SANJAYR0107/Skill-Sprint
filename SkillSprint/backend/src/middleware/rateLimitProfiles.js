import rateLimit from "express-rate-limit";

const jsonLimitHandler = (message) => (req, res) => {
  return res.status(429).json({ error: message });
};

export const registerLimiter = rateLimit({
  windowMs: 30 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: jsonLimitHandler("Too many registration attempts. Please try again later."),
});

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: process.env.NODE_ENV === "production" ? 8 : 200,
  standardHeaders: true,
  legacyHeaders: false,
  // Only skip rate limiting in development mode (not in production or test)
  skip: () => process.env.NODE_ENV === "development",
  // Brute-force attempts are usually failed logins; this prioritizes blocking repeated failures.
  skipSuccessfulRequests: true,
  handler: jsonLimitHandler("Too many failed login attempts. Please wait and retry."),
});

export const refreshLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  handler: jsonLimitHandler("Too many token refresh requests. Please try again shortly."),
});

export const commentReadLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  handler: jsonLimitHandler("Too many comment requests. Slow down and try again."),
});

export const commentWriteLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  handler: jsonLimitHandler("Too many comment actions. Please wait before posting again."),
});
