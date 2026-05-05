import axios from "../api/axios";

let cachedConfig = null;
let cachedAt = 0;
const CACHE_TTL_MS = 60 * 1000;

export const getExperimentConfig = async ({ force = false } = {}) => {
  const now = Date.now();
  if (!force && cachedConfig && now - cachedAt < CACHE_TTL_MS) {
    return cachedConfig;
  }
  const res = await axios.get("/api/experiments/me");
  cachedConfig = res.data || {};
  cachedAt = now;
  return cachedConfig;
};

export const getAssignedVariant = (config, experimentKey, fallback = null) => {
  return config?.experiments?.[experimentKey]?.variant || fallback;
};

export const getExperimentPayload = (config, experimentKey, fallback = {}) => {
  return config?.experiments?.[experimentKey]?.payload || fallback;
};

export const trackExposure = async ({ experimentKey, variant, page, payload = {} }) => {
  await axios.post("/api/experiments/exposure", {
    experimentKey,
    variant,
    page,
    payload,
  });
};

