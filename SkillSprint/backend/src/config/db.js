import mongoose from "mongoose";
import { logger } from "../utils/logger.js";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const MAX_RETRIES = Math.max(1, Number(process.env.DB_CONNECT_MAX_RETRIES || 5));
const BASE_DELAY_MS = Math.max(100, Number(process.env.DB_CONNECT_BASE_DELAY_MS || 500));
const MAX_DELAY_MS = Math.max(BASE_DELAY_MS, Number(process.env.DB_CONNECT_MAX_DELAY_MS || 10000));

let lastMongoHealth = {
  checkedAt: null,
  ready: false,
  writablePrimary: false,
  latencyMs: null,
  error: "",
};

const backoffDelay = (attempt) => {
  const exp = Math.min(MAX_DELAY_MS, BASE_DELAY_MS * 2 ** attempt);
  return exp;
};

const connectDB = async () => {
  let lastError = null;
  for (let attempt = 0; attempt < MAX_RETRIES; attempt += 1) {
    try {
      await mongoose.connect(process.env.MONGO_URI);
      logger.info("MongoDB connected", {
        component: "database",
        attempt: attempt + 1,
      });
      return;
    } catch (error) {
      lastError = error;
      const delayMs = backoffDelay(attempt);
      logger.warn("MongoDB connection attempt failed", {
        component: "database",
        attempt: attempt + 1,
        maxRetries: MAX_RETRIES,
        delayMs,
        error: error?.message || String(error),
      });
      if (attempt < MAX_RETRIES - 1) {
        await sleep(delayMs);
      }
    }
  }
  logger.fatal("MongoDB connection failed after retries", {
    component: "database",
    retries: MAX_RETRIES,
    error: lastError?.message || String(lastError),
  });
  process.exit(1);
};

export const isMongoReady = () => mongoose.connection.readyState === 1;

export const checkMongoHealth = async () => {
  const started = Date.now();
  if (!isMongoReady()) {
    lastMongoHealth = {
      checkedAt: new Date().toISOString(),
      ready: false,
      writablePrimary: false,
      latencyMs: Date.now() - started,
      error: "mongoose_not_connected",
    };
    return lastMongoHealth;
  }

  try {
    const admin = mongoose.connection.db.admin();
    const ping = await admin.ping();
    const hello = await admin.command({ hello: 1 });
    const writablePrimary = Boolean(hello?.isWritablePrimary);
    const ok = Number(ping?.ok) === 1;

    lastMongoHealth = {
      checkedAt: new Date().toISOString(),
      ready: ok && writablePrimary,
      writablePrimary,
      latencyMs: Date.now() - started,
      error: "",
    };
    return lastMongoHealth;
  } catch (error) {
    lastMongoHealth = {
      checkedAt: new Date().toISOString(),
      ready: false,
      writablePrimary: false,
      latencyMs: Date.now() - started,
      error: error?.message || String(error),
    };
    return lastMongoHealth;
  }
};

export const getLastMongoHealth = () => lastMongoHealth;

export default connectDB;
