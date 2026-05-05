import crypto from "crypto";
import IORedis from "ioredis";
import { Queue, QueueEvents, Worker } from "bullmq";
import { logger } from "../utils/logger.js";
import { incrementJudgeJobFailureCounter } from "../../metrics.js";

const MAX_CONCURRENCY = Math.max(1, Number(process.env.JUDGE_QUEUE_CONCURRENCY || 2));
const WAIT_TIMEOUT_MS = Math.max(5_000, Number(process.env.JUDGE_QUEUE_WAIT_TIMEOUT_MS || 120_000));
const QUEUE_NAME = process.env.JUDGE_QUEUE_NAME || "judge-jobs";
const DRIVER = String(process.env.JUDGE_QUEUE_DRIVER || "bullmq").toLowerCase();
const REDIS_URL = String(process.env.REDIS_URL || "").trim();
const parseBoolean = (value, fallback = false) => {
  if (typeof value !== "string") return fallback;
  const normalized = value.trim().toLowerCase();
  if (["1", "true", "yes", "on"].includes(normalized)) return true;
  if (["0", "false", "no", "off"].includes(normalized)) return false;
  return fallback;
};
const strictDependencyChecksEnabled = () =>
  parseBoolean(process.env.STRICT_DEPENDENCY_CHECKS, false);

const resolveDriver = () => {
  if (DRIVER === "memory") return "memory";
  if (!REDIS_URL) return "memory";
  return "bullmq";
};

const runtimeDriver = resolveDriver();

let redisConnection = null;
let bullQueue = null;
let bullEvents = null;
let bullWorker = null;
let memoryProcessor = null;

const memoryQueue = [];
const memoryJobs = new Map();
let memoryActiveWorkers = 0;

const now = () => Date.now();

const getRedisConnection = () => {
  if (runtimeDriver !== "bullmq") return null;
  if (redisConnection) return redisConnection;
  redisConnection = new IORedis(REDIS_URL, {
    maxRetriesPerRequest: null,
    enableReadyCheck: true,
  });
  return redisConnection;
};

const getBullQueue = () => {
  if (runtimeDriver !== "bullmq") return null;
  if (bullQueue) return bullQueue;
  bullQueue = new Queue(QUEUE_NAME, { connection: getRedisConnection() });
  return bullQueue;
};

const getBullEvents = () => {
  if (runtimeDriver !== "bullmq") return null;
  if (bullEvents) return bullEvents;
  bullEvents = new QueueEvents(QUEUE_NAME, { connection: getRedisConnection() });
  return bullEvents;
};

const runMemoryNext = async () => {
  if (memoryActiveWorkers >= MAX_CONCURRENCY) return;
  const next = memoryQueue.shift();
  if (!next) return;
  if (typeof memoryProcessor !== "function") {
    next.status = "failed";
    next.completedAt = now();
    next.error = "Judge queue processor is not configured.";
    memoryJobs.set(next.id, next);
    incrementJudgeJobFailureCounter(runtimeDriver);
    next.reject(new Error(next.error));
    return;
  }

  memoryActiveWorkers += 1;
  next.status = "running";
  next.startedAt = now();
  memoryJobs.set(next.id, next);

  try {
    const result = await memoryProcessor(next.payload);
    next.status = "completed";
    next.result = result;
    next.completedAt = now();
    memoryJobs.set(next.id, next);
    next.resolve({ jobId: next.id, result });
  } catch (error) {
    next.status = "failed";
    next.error = error?.message || String(error);
    next.completedAt = now();
    memoryJobs.set(next.id, next);
    incrementJudgeJobFailureCounter(runtimeDriver);
    next.reject(error);
  } finally {
    memoryActiveWorkers -= 1;
    setTimeout(runMemoryNext, 0);
  }
};

const randomId = () => crypto.randomBytes(8).toString("hex");

const sanitizePayload = (payload) => ({
  language: payload?.language || "",
  source: payload?.source || "",
  testcases: Array.isArray(payload?.testcases) ? payload.testcases : [],
  problemSlug: payload?.problemSlug || "",
});

export const configureJudgeQueueProcessor = (processor) => {
  if (typeof processor !== "function") {
    throw new Error("configureJudgeQueueProcessor expects a function.");
  }
  memoryProcessor = processor;
  return { ok: true, driver: runtimeDriver };
};

export const startJudgeWorker = (processor) => {
  if (typeof processor !== "function") {
    throw new Error("startJudgeWorker expects a function.");
  }
  if (runtimeDriver === "memory") {
    memoryProcessor = processor;
    return { ok: true, mode: "memory", started: true };
  }
  if (bullWorker) {
    return { ok: true, mode: "bullmq", started: true };
  }
  bullWorker = new Worker(
    QUEUE_NAME,
    async (job) => {
      const payload = sanitizePayload(job.data || {});
      return processor(payload);
    },
    {
      concurrency: MAX_CONCURRENCY,
      connection: getRedisConnection(),
    }
  );
  bullWorker.on("failed", (job, error) => {
    if (!job) return;
    incrementJudgeJobFailureCounter(runtimeDriver);
    logger.error("Judge worker failed", {
      component: "judgeQueue",
      jobId: String(job.id),
      error: error?.message || String(error),
    });
  });
  return { ok: true, mode: "bullmq", started: true };
};

export const enqueueJudgeJob = async (payload, options = {}) => {
  const waitForResult = options.waitForResult !== false;
  const timeoutMs = Math.max(5_000, Number(options.timeoutMs || WAIT_TIMEOUT_MS));
  const data = sanitizePayload(payload);

  if (runtimeDriver === "memory") {
    const id = `mem_${now()}_${randomId()}`;
    const job = {
      id,
      payload: data,
      status: "queued",
      createdAt: now(),
      startedAt: null,
      completedAt: null,
      error: "",
      result: null,
      resolve: null,
      reject: null,
    };
    memoryJobs.set(id, job);
    if (!waitForResult) {
      memoryQueue.push({
        ...job,
        resolve: () => {},
        reject: () => {},
      });
      setTimeout(runMemoryNext, 0);
      return { jobId: id, accepted: true };
    }

    return new Promise((resolve, reject) => {
      memoryQueue.push({
        ...job,
        resolve,
        reject,
      });
      setTimeout(runMemoryNext, 0);
    });
  }

  const queue = getBullQueue();
  const job = await queue.add("judge", data, {
    removeOnComplete: 200,
    removeOnFail: 200,
    attempts: 2,
    backoff: {
      type: "exponential",
      delay: 800,
    },
  });

  const jobId = String(job.id);
  if (!waitForResult) {
    return { jobId, accepted: true };
  }

  const events = getBullEvents();
  const result = await job.waitUntilFinished(events, timeoutMs);
  return { jobId, result };
};

export const getJudgeJob = async (jobId) => {
  if (!jobId) return null;
  if (runtimeDriver === "memory") {
    const job = memoryJobs.get(jobId);
    if (!job) return null;
    return {
      id: job.id,
      status: job.status,
      createdAt: job.createdAt,
      startedAt: job.startedAt,
      completedAt: job.completedAt,
      queueMs:
        typeof job.startedAt === "number" && typeof job.createdAt === "number"
          ? Math.max(0, job.startedAt - job.createdAt)
          : null,
      error: job.error || "",
    };
  }

  const queue = getBullQueue();
  const job = await queue.getJob(jobId);
  if (!job) return null;
  const state = await job.getState();
  const processedOn = job.processedOn || null;
  const timestamp = job.timestamp || null;
  return {
    id: String(job.id),
    status: state,
    createdAt: timestamp,
    startedAt: processedOn,
    completedAt: job.finishedOn || null,
    queueMs:
      typeof processedOn === "number" && typeof timestamp === "number"
        ? Math.max(0, processedOn - timestamp)
        : null,
    error: job.failedReason || "",
  };
};

export const getJudgeQueueStats = async () => {
  if (runtimeDriver === "memory") {
    return {
      driver: "memory",
      activeWorkers: memoryActiveWorkers,
      queued: memoryQueue.length,
      maxConcurrency: MAX_CONCURRENCY,
    };
  }
  const queue = getBullQueue();
  const counts = await queue.getJobCounts(
    "waiting",
    "active",
    "completed",
    "failed",
    "delayed"
  );
  return {
    driver: "bullmq",
    activeWorkers: counts.active || 0,
    queued: (counts.waiting || 0) + (counts.delayed || 0),
    completed: counts.completed || 0,
    failed: counts.failed || 0,
    maxConcurrency: MAX_CONCURRENCY,
  };
};

export const getJudgeQueueRuntime = () => ({
  driver: runtimeDriver,
  queueName: QUEUE_NAME,
  redisConfigured: Boolean(REDIS_URL),
});

export const checkJudgeQueueReadiness = async () => {
  const strictDependencyChecks = strictDependencyChecksEnabled();
  if (runtimeDriver !== "bullmq") {
    const isProd = process.env.NODE_ENV === "production";
    const redisRequired = isProd || strictDependencyChecks;
    const ok = !redisRequired;
    return {
      ok,
      driver: runtimeDriver,
      redisConfigured: Boolean(REDIS_URL),
      strictDependencyChecks,
      status: ok
        ? "not_required"
        : strictDependencyChecks
          ? "redis_required_in_strict_mode"
          : "redis_required_in_production",
    };
  }

  try {
    const client = getRedisConnection();
    const pong = await client.ping();
    return {
      ok: pong === "PONG",
      driver: runtimeDriver,
      redisConfigured: true,
      strictDependencyChecks,
      status: pong === "PONG" ? "ready" : "unexpected_response",
    };
  } catch (error) {
    return {
      ok: false,
      driver: runtimeDriver,
      redisConfigured: true,
      strictDependencyChecks,
      status: "error",
      error: error?.message || String(error),
    };
  }
};

export const shutdownJudgeQueue = async () => {
  if (bullWorker) {
    await bullWorker.close();
    bullWorker = null;
  }
  if (bullEvents) {
    await bullEvents.close();
    bullEvents = null;
  }
  if (bullQueue) {
    await bullQueue.close();
    bullQueue = null;
  }
  if (redisConnection) {
    await redisConnection.quit();
    redisConnection = null;
  }
};
