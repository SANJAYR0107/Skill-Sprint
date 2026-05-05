import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";
import mongoSanitize from "express-mongo-sanitize";
import xss from "xss-clean";
import cookieParser from "cookie-parser";
import { checkJudgeQueueReadiness, getJudgeQueueStats } from "./services/judgeQueue.js";
import { checkMongoHealth } from "./config/db.js";
import { errorLogger, requestIdMiddleware, requestLogger } from "./middleware/errorLogger.js";
import {
  metricsHandler,
  metricsMiddleware,
  setQueueStatsProvider,
} from "../metrics.js";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import mockRoutes from "./routes/mockRoutes.js";
import statsRoutes from "./routes/statsRoutes.js";
import submissionRoutes from "./routes/submissionRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import noteRoutes from "./routes/noteRoutes.js";
import supportRoutes from "./routes/supportRoutes.js";
import aptitudeRoutes from "./routes/aptitudeRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import experimentRoutes from "./routes/experimentRoutes.js";

const app = express();

app.set("trust proxy", 1);
app.disable("x-powered-by");

const isProd = process.env.NODE_ENV === "production";
app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: false,
      directives: {
        defaultSrc: ["'none'"],
        baseUri: ["'self'"],
        frameAncestors: ["'none'"],
        formAction: ["'self'"],
        connectSrc: ["'self'"],
        imgSrc: ["'self'", "data:"],
        scriptSrc: ["'none'"],
        styleSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameSrc: ["'none'"],
      },
    },
    hsts: isProd
      ? {
          maxAge: 15552000,
          includeSubDomains: true,
          preload: true,
        }
      : false,
    frameguard: { action: "deny" },
    referrerPolicy: { policy: "no-referrer" },
  })
);

app.use(requestIdMiddleware);
app.use(metricsMiddleware);
app.use(requestLogger);
app.use(compression());

const allowedOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((item) => item.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (!isProd) return callback(null, true);
      if (allowedOrigins.length === 0) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(null, false);
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "5mb" }));
app.use(cookieParser());
app.use(mongoSanitize());
app.use(xss());

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isProd ? 50 : 500,
  standardHeaders: true,
  legacyHeaders: false,
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => {
    const path = String(req.path || "");
    // Do not let noisy analytics traffic or auth endpoints exhaust the shared API bucket.
    if (path.startsWith("/auth/")) return true;
    if (path === "/analytics/events") return true;
    return false;
  },
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "skillsprint-backend",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    requestId: req.id,
  });
});

setQueueStatsProvider(getJudgeQueueStats);
app.get("/metrics", metricsHandler);

app.get("/ready", async (req, res) => {
  const mongoHealth = await checkMongoHealth();
  const redis = await checkJudgeQueueReadiness();
  const ready = mongoHealth.ready && redis.ok;

  const payload = {
    status: ready ? "ready" : "not_ready",
    service: "skillsprint-backend",
    timestamp: new Date().toISOString(),
    requestId: req.id,
    dependencies: {
      mongo: {
        ready: mongoHealth.ready,
        writablePrimary: mongoHealth.writablePrimary,
        latencyMs: mongoHealth.latencyMs,
        error: mongoHealth.error || undefined,
      },
      redis,
    },
  };

  res.status(ready ? 200 : 503).json(payload);
});

// Compatibility aliases.
app.get("/health/live", (req, res) => {
  res.redirect(307, "/health");
});

app.get("/health/ready", (req, res) => {
  res.redirect(307, "/ready");
});

app.use("/api", apiLimiter);
app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/mock-tests", mockRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/submissions", submissionRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/support", supportRoutes);
app.use("/api/aptitude", aptitudeRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/experiments", experimentRoutes);

app.get("/", (req, res) => {
  res.send("SkillSprint backend running");
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found", requestId: req.id || "unknown" });
});

app.use(errorLogger);

export default app;
