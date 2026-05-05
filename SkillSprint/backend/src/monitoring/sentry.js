import * as Sentry from "@sentry/node";
import { logger, sanitizeForLogs } from "../utils/logger.js";

let sentryEnabled = false;

const shouldEnable = () => {
  const isProd = process.env.NODE_ENV === "production";
  const dsn = String(process.env.SENTRY_DSN || "").trim();
  return { isProd, dsn, enabled: isProd && Boolean(dsn) };
};

const sanitizeEvent = (event) => sanitizeForLogs(event);

export const initSentry = () => {
  const { dsn, isProd } = shouldEnable();
  if (!isProd) {
    logger.info("Sentry disabled outside production", { component: "sentry" });
    return false;
  }
  if (!dsn) {
    logger.warn("Sentry disabled because SENTRY_DSN is missing", { component: "sentry" });
    return false;
  }

  Sentry.init({
    dsn,
    environment: process.env.NODE_ENV || "production",
    beforeSend(event) {
      return sanitizeEvent(event);
    },
  });
  sentryEnabled = true;
  logger.info("Sentry enabled", { component: "sentry" });
  return true;
};

export const isSentryEnabled = () => sentryEnabled;

export const captureException = (error, context = {}) => {
  if (!sentryEnabled) return;
  Sentry.withScope((scope) => {
    const safeContext = sanitizeForLogs(context);
    for (const [key, value] of Object.entries(safeContext || {})) {
      scope.setContext(key, typeof value === "object" ? value : { value });
    }
    Sentry.captureException(error);
  });
};
