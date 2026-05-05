import dotenv from "dotenv";
dotenv.config();

import { enforceStartupSecrets } from "./config/startupSecrets.js";
import connectDB from "./config/db.js";
import app from "./app.js";
import { captureException, initSentry } from "./monitoring/sentry.js";
import { getJudgeQueueRuntime, shutdownJudgeQueue, startJudgeWorker } from "./services/judgeQueue.js";
import { processJudgePayload } from "./services/judgeProcessor.js";
import { logger } from "./utils/logger.js";

enforceStartupSecrets();
initSentry();

const PORT = Number(process.env.PORT || 5000);
const PRESTOP_DELAY_MS = Math.max(0, Number(process.env.PRESTOP_DELAY_MS || 5000));
const SHUTDOWN_TIMEOUT_MS = Math.max(1000, Number(process.env.SHUTDOWN_TIMEOUT_MS || 20000));
let shuttingDown = false;

const installProcessErrorHandlers = () => {
  process.on("unhandledRejection", (reason) => {
    logger.error("Unhandled promise rejection", {
      component: "process",
      error: reason instanceof Error ? reason.message : String(reason),
    });
    captureException(reason instanceof Error ? reason : new Error(String(reason)), {
      process: { type: "unhandledRejection" },
    });
  });

  process.on("uncaughtException", (error) => {
    logger.fatal("Uncaught exception", {
      component: "process",
      error: error?.message || String(error),
    });
    captureException(error, {
      process: { type: "uncaughtException" },
    });
  });
};

installProcessErrorHandlers();

await connectDB();

const judgeQueueRuntime = getJudgeQueueRuntime();
if (judgeQueueRuntime.driver === "memory") {
  startJudgeWorker(processJudgePayload);
  logger.info("Judge worker attached in-process", {
    component: "server",
    driver: judgeQueueRuntime.driver,
    runnerMode: process.env.RUNNER_MODE || "disabled",
  });
}

const server = app.listen(PORT, () => {
  logger.info("SkillSprint backend started", {
    component: "server",
    port: PORT,
    environment: process.env.NODE_ENV || "development",
    runnerMode: process.env.RUNNER_MODE || "disabled",
  });
});

const gracefulShutdown = async (signal) => {
  if (shuttingDown) return;
  shuttingDown = true;
  logger.warn("Received shutdown signal", {
    component: "server",
    signal,
    preStopDelayMs: PRESTOP_DELAY_MS,
  });

  if (PRESTOP_DELAY_MS > 0) {
    await new Promise((resolve) => setTimeout(resolve, PRESTOP_DELAY_MS));
  }

  const hardTimeout = setTimeout(() => {
    logger.fatal("Forced shutdown after timeout", {
      component: "server",
      timeoutMs: SHUTDOWN_TIMEOUT_MS,
    });
    process.exit(1);
  }, SHUTDOWN_TIMEOUT_MS);

  try {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) return reject(error);
        return resolve();
      });
    });
    await shutdownJudgeQueue();
    logger.info("Graceful shutdown completed", { component: "server", signal });
    clearTimeout(hardTimeout);
    process.exit(0);
  } catch (error) {
    logger.fatal("Graceful shutdown failed", {
      component: "server",
      signal,
      error: error?.message || String(error),
    });
    clearTimeout(hardTimeout);
    process.exit(1);
  }
};

process.on("SIGTERM", () => {
  gracefulShutdown("SIGTERM");
});

process.on("SIGINT", () => {
  gracefulShutdown("SIGINT");
});
