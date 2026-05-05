import dotenv from "dotenv";
import { captureException, initSentry } from "./monitoring/sentry.js";
import { logger } from "./utils/logger.js";

dotenv.config();
initSentry();

const [{ startJudgeWorker, getJudgeQueueRuntime }, { processJudgePayload }] = await Promise.all([
  import("./services/judgeQueue.js"),
  import("./services/judgeProcessor.js"),
]);

const runtime = getJudgeQueueRuntime();
const started = startJudgeWorker(processJudgePayload);

logger.info("Judge worker started", {
  component: "judgeWorker",
  mode: started.mode,
  driver: runtime.driver,
  queueName: runtime.queueName,
  redisConfigured: runtime.redisConfigured,
});

process.on("unhandledRejection", (err) => {
  logger.error("Worker unhandled rejection", {
    component: "judgeWorker",
    error: err?.message || String(err),
  });
  captureException(err instanceof Error ? err : new Error(String(err)), {
    process: { type: "unhandledRejection", component: "judgeWorker" },
  });
});

process.on("uncaughtException", (err) => {
  logger.fatal("Worker uncaught exception", {
    component: "judgeWorker",
    error: err?.message || String(err),
  });
  captureException(err, {
    process: { type: "uncaughtException", component: "judgeWorker" },
  });
});
