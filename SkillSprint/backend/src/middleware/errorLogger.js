import { captureException } from "../monitoring/sentry.js";
import { generateRequestId, logger, sanitizeForLogs } from "../utils/logger.js";

/**
 * Optional webhook alert for critical errors
 */
async function sendAlertWebhook(error, context) {
  const webhookUrl = process.env.ALERT_WEBHOOK_URL;
  if (!webhookUrl) return;

  try {
    const payload = {
      timestamp: new Date().toISOString(),
      level: "ERROR",
      message: error.message,
      code: error.code || "UNKNOWN",
      context: sanitizeForLogs(context),
    };

    await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "SkillSprint/1.0",
      },
      body: JSON.stringify(payload),
    }).catch(() => {
      // Silently fail webhook; don't block request
    });
  } catch (webhookError) {
    // Log locally if webhook fails
    logger.error("Alert webhook failed", {
      component: "alerting",
      error: webhookError?.message || String(webhookError),
    });
  }
}

/**
 * Central error logger middleware
 * Use at END of middleware chain: app.use(errorLogger)
 */
export const errorLogger = (err, req, res, _next) => {
  const requestId = req.id || req.headers["x-request-id"] || "unknown";
  const statusCode = err.statusCode || err.status || 500;

  logger[statusCode >= 500 ? "error" : "warn"]("Request failed", {
    requestId,
    statusCode,
    error: err.message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
    route: req.originalUrl || req.path,
    method: req.method,
    ip: req.ip,
    userId: req.user?.id || err.userId || null,
  });

  // Alert for critical (5XX) errors
  if (statusCode >= 500) {
    captureException(err, {
      request: {
        requestId,
        method: req.method,
        route: req.originalUrl || req.path,
      },
      body: sanitizeForLogs(req.body || {}),
      query: sanitizeForLogs(req.query || {}),
      user: req.user ? { id: req.user.id } : null,
    });
    sendAlertWebhook(err, {
      requestId,
      method: req.method,
      path: req.originalUrl || req.path,
      body: sanitizeForLogs(req.body),
      user: req.user ? { id: req.user.id } : null,
    }).catch(() => {
      /* webhook already logged internally */
    });
  }

  // Respond without leaking internals
  const responsePayload = {
    error: statusCode >= 500 ? "Internal server error" : err.message,
    requestId,
    ...(process.env.NODE_ENV === "development" && { details: err.message }),
  };

  res.status(statusCode).json(responsePayload);
};

/**
 * Request ID middleware (add before error logger for tracking)
 */
export const requestIdMiddleware = (req, _res, next) => {
  req.id = req.headers["x-request-id"] || generateRequestId();
  next();
};

/**
 * Log successful requests in production
 */
export const requestLogger = (req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const durationMs = Date.now() - start;
    const level = res.statusCode >= 500 ? "error" : res.statusCode >= 400 ? "warn" : "info";
    logger[level]("Request completed", {
      requestId: req.id,
      route: req.originalUrl || req.path,
      method: req.method,
      statusCode: res.statusCode,
      durationMs,
    });
  });
  next();
};
