import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import User from "../models/User.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { updateLoginStreak } from "../services/statsService.js";
import { validatePasswordStrength } from "../security/passwordPolicy.js";
import { generateRefreshToken, hashRefreshToken } from "../security/tokenSecurity.js";
import { verifyTotpToken } from "../security/mfaSecurity.js";
import { sendPasswordResetOtpEmail } from "../services/emailService.js";
import {
  loginLimiter,
  refreshLimiter,
  registerLimiter,
} from "../middleware/rateLimitProfiles.js";
import { logger } from "../utils/logger.js";

const router = express.Router();

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const generateToken = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing in .env");
  }
  const payload = {
    id: user?._id || user?.id || user,
  };
  if (user?.role) {
    payload.role = user.role;
  }
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "7d" });
};

const refreshLifetimeMs = 14 * 24 * 60 * 60 * 1000;
const maxRefreshTokens = 5;
const MAX_FAILED_LOGIN_ATTEMPTS = 5;
const LOGIN_LOCK_WINDOW_MS = 15 * 60 * 1000;
const PASSWORD_RESET_OTP_TTL_MS = 5 * 60 * 1000;

const getCookieOptions = () => {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProd,
    // Strict sameSite minimizes CSRF token replay from external origins.
    sameSite: "strict",
    path: "/",
    maxAge: 14 * 24 * 60 * 60 * 1000,
  };
};

const getClearCookieOptions = () => {
  const cookieOptions = { ...getCookieOptions() };
  delete cookieOptions.maxAge;
  return cookieOptions;
};

const normalizeRefreshTokens = (tokens = []) => {
  return tokens
    .filter((entry) => entry && typeof entry.tokenHash === "string" && entry.tokenHash.trim())
    .map((entry) => ({
      tokenHash: entry.tokenHash.trim(),
      expiresAt: entry.expiresAt ? new Date(entry.expiresAt) : null,
    }))
    .filter((entry) => entry.expiresAt && !Number.isNaN(entry.expiresAt.getTime()));
};

const generatePasswordResetOtp = () => {
  return String(Math.floor(100000 + Math.random() * 900000));
};

const hashPasswordResetOtp = (email, otp) => {
  const secret = process.env.REFRESH_TOKEN_SECRET || process.env.JWT_SECRET || "fallback-secret";
  return crypto
    .createHmac("sha256", secret)
    .update(`${String(email || "").toLowerCase()}::${String(otp || "").trim()}`)
    .digest("hex");
};

// REGISTER
router.post("/register", registerLimiter, async (req, res) => {
  try {
    const name = req.body.name?.trim();
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password?.trim();
    const phone = req.body.phone?.trim() || "";
    const avatarDataUrl = req.body.avatarDataUrl?.trim() || "";

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    const passwordPolicy = validatePasswordStrength(password);
    if (!passwordPolicy.ok) {
      return res.status(400).json({ message: passwordPolicy.message });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      phone,
      avatarDataUrl,
      role: "user",
    });

    await newUser.save();

    return res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    logger.error("Register route failed", { component: "authRoutes", error: error?.message || error });
    return res.status(500).json({ message: "Server error" });
  }
});

// LOGIN
router.post("/login", loginLimiter, async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password?.trim();

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const now = Date.now();
    if (user.lockUntil && new Date(user.lockUntil).getTime() > now) {
      return res.status(423).json({
        message: "Account temporarily locked after repeated failed logins. Try again later.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      // Account lockout blocks brute-force password guessing against a valid account.
      const attempts = Number(user.failedLoginAttempts || 0) + 1;
      user.failedLoginAttempts = attempts;
      if (attempts >= MAX_FAILED_LOGIN_ATTEMPTS) {
        user.lockUntil = new Date(now + LOGIN_LOCK_WINDOW_MS);
        user.failedLoginAttempts = 0;
      }
      await user.save();
      if (user.lockUntil) {
        return res.status(423).json({
          message: "Account temporarily locked after repeated failed logins. Try again later.",
        });
      }
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (user.failedLoginAttempts || user.lockUntil) {
      user.failedLoginAttempts = 0;
      user.lockUntil = null;
    }

    if (user.role === "admin" && user.mfaEnabled) {
      const mfaToken = req.headers["x-mfa-token"] || req.body?.mfaToken;
      if (!mfaToken) {
        return res.status(403).json({
          message: "MFA token is required for admin login.",
          mfaRequired: true,
        });
      }
      const validMfa = verifyTotpToken({ encryptedSecret: user.mfaSecret, token: mfaToken });
      if (!validMfa) {
        return res.status(403).json({
          message: "Invalid MFA token.",
          mfaRequired: true,
        });
      }
    }

    const token = generateToken(user);
    const refreshToken = generateRefreshToken();
    // Store only a hash of refresh tokens so database exposure does not expose active sessions.
    const refreshTokenHash = hashRefreshToken(refreshToken);
    const refreshExpiresAt = new Date(Date.now() + refreshLifetimeMs);

    const tokens = normalizeRefreshTokens(Array.isArray(user.refreshTokens) ? user.refreshTokens : []);
    tokens.push({ tokenHash: refreshTokenHash, expiresAt: refreshExpiresAt });
    user.refreshTokens = tokens.slice(-maxRefreshTokens);
    user.refreshToken = "";
    user.refreshTokenExpires = null;
    updateLoginStreak(user);
    await user.save();

    res.cookie("refreshToken", refreshToken, getCookieOptions());

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        premium: user.premium || false,
      },
    });
  } catch (error) {
    logger.error("Login route failed", { component: "authRoutes", error: error?.message || error });
    return res.status(500).json({ message: "Server error" });
  }
});

// REFRESH TOKEN
router.post("/refresh", refreshLimiter, async (req, res) => {
  try {
    const { refreshToken } = req.body || {};
    const tokenValue = refreshToken || req.cookies?.refreshToken;
    if (!tokenValue) {
      return res.status(400).json({ message: "Refresh token is required" });
    }

    const incomingHash = hashRefreshToken(tokenValue);
    const user = await User.findOne({ "refreshTokens.tokenHash": incomingHash });
    if (!user) {
      return res.status(401).json({ message: "Invalid refresh token" });
    }

    const now = new Date();
    const tokens = normalizeRefreshTokens(Array.isArray(user.refreshTokens) ? user.refreshTokens : []);
    const matchIndex = tokens.findIndex((entry) => entry.tokenHash === incomingHash);
    if (matchIndex < 0) {
      return res.status(401).json({ message: "Invalid refresh token" });
    }
    const match = tokens[matchIndex];
    if (match.expiresAt < now) {
      user.refreshTokens = tokens.filter((entry) => entry.tokenHash !== incomingHash);
      await user.save();
      return res.status(401).json({ message: "Refresh token expired" });
    }

    const token = generateToken(user);
    const nextRefreshToken = generateRefreshToken();
    const nextRefreshTokenHash = hashRefreshToken(nextRefreshToken);
    const refreshExpiresAt = new Date(Date.now() + refreshLifetimeMs);

    // Rotate on every refresh and invalidate the old hash to prevent replay attacks.
    const filtered = tokens.filter((entry) => entry.tokenHash !== incomingHash);
    filtered.push({ tokenHash: nextRefreshTokenHash, expiresAt: refreshExpiresAt });
    user.refreshTokens = filtered.slice(-maxRefreshTokens);
    user.refreshToken = "";
    user.refreshTokenExpires = null;
    await user.save();

    res.cookie("refreshToken", nextRefreshToken, getCookieOptions());
    return res.json({ token });
  } catch (error) {
    logger.error("Refresh route failed", { component: "authRoutes", error: error?.message || error });
    return res.status(500).json({ message: "Server error" });
  }
});

// FORGOT PASSWORD (OTP)
router.post("/forgot-password", registerLimiter, async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    if (!email) {
      return res.status(400).json({ message: "Email is required." });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Invalid email format." });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User with this email does not exist." });
    }

    const otp = generatePasswordResetOtp();
    user.otp = hashPasswordResetOtp(email, otp);
    user.otpExpiry = new Date(Date.now() + PASSWORD_RESET_OTP_TTL_MS);
    await user.save();

    let emailDelivered = true;
    try {
      await sendPasswordResetOtpEmail({ toEmail: email, otp });
    } catch (mailError) {
      // In local development, allow OTP flow without SMTP by logging OTP server-side only.
      if (process.env.NODE_ENV !== "production") {
        emailDelivered = false;
        logger.warn("OTP email delivery failed in dev mode", {
          component: "authRoutes",
          error: mailError?.message || String(mailError),
        });
        logger.info("Dev OTP generated", {
          component: "authRoutes",
          email,
          otp,
        });
      } else {
        throw mailError;
      }
    }
    if (!emailDelivered) {
      return res.status(200).json({
        message: "OTP sent (dev log mode)",
        note: "Check backend terminal for OTP",
      });
    }
    return res.status(200).json({ message: "OTP sent to your email" });
  } catch (error) {
    logger.error("Forgot password route failed", {
      component: "authRoutes",
      error: error?.message || error,
    });
    if (error?.code === "EAUTH") {
      return res.status(502).json({
        message: "Email delivery authentication failed. Update EMAIL_USER/EMAIL_PASS (Gmail App Password).",
      });
    }
    return res.status(500).json({ message: "Server error" });
  }
});

// RESET PASSWORD (OTP)
router.post("/reset-password", registerLimiter, async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const otp = String(req.body.otp || "").trim();
    const newPassword = req.body.newPassword?.trim();

    if (!email || !otp || !newPassword) {
      return res.status(400).json({ message: "Email, OTP, and new password are required." });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Invalid email format." });
    }
    const passwordPolicy = validatePasswordStrength(newPassword);
    if (!passwordPolicy.ok) {
      return res.status(400).json({ message: passwordPolicy.message });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid or expired OTP." });
    }
    if (!user.otp || !user.otpExpiry) {
      return res.status(400).json({ message: "Invalid or expired OTP." });
    }
    if (new Date(user.otpExpiry).getTime() < Date.now()) {
      user.otp = "";
      user.otpExpiry = null;
      await user.save();
      return res.status(400).json({ message: "Invalid or expired OTP." });
    }

    const incomingOtpHash = hashPasswordResetOtp(email, otp);
    if (incomingOtpHash !== user.otp) {
      return res.status(400).json({ message: "Invalid or expired OTP." });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.otp = "";
    user.otpExpiry = null;
    user.failedLoginAttempts = 0;
    user.lockUntil = null;
    // Revoke active refresh sessions after credential reset.
    user.refreshTokens = [];
    user.refreshToken = "";
    user.refreshTokenExpires = null;
    await user.save();

    return res.json({ message: "Password reset successful." });
  } catch (error) {
    logger.error("Reset password route failed", {
      component: "authRoutes",
      error: error?.message || error,
    });
    return res.status(500).json({ message: "Server error" });
  }
});

// LOGOUT
router.post("/logout", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user?.id);
    if (user) {
      const tokenValue = req.cookies?.refreshToken;
      if (tokenValue && Array.isArray(user.refreshTokens)) {
        const tokenHash = hashRefreshToken(tokenValue);
        user.refreshTokens = normalizeRefreshTokens(user.refreshTokens).filter(
          (entry) => entry.tokenHash !== tokenHash
        );
      }
      user.refreshToken = "";
      user.refreshTokenExpires = null;
      await user.save();
    }
    res.clearCookie("refreshToken", getClearCookieOptions());
    return res.json({ ok: true });
  } catch {
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;
