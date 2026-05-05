import crypto from "crypto";
import { EXPERIMENTS, FEATURE_FLAGS } from "../config/experiments.js";

const hashPercent = (seed) => {
  const hash = crypto.createHash("sha256").update(String(seed)).digest("hex").slice(0, 8);
  const value = Number.parseInt(hash, 16);
  if (!Number.isFinite(value)) return 0;
  return value % 100;
};

const pickVariant = (experimentKey, userId, variants = []) => {
  if (!Array.isArray(variants) || variants.length === 0) return null;
  const normalized = variants
    .map((item) => ({
      ...item,
      weight: Math.max(0, Number(item.weight) || 0),
    }))
    .filter((item) => item.weight > 0);
  if (normalized.length === 0) return null;

  const totalWeight = normalized.reduce((sum, item) => sum + item.weight, 0);
  if (totalWeight <= 0) return null;

  const bucket = hashPercent(`exp:${experimentKey}:${userId}`) % totalWeight;
  let cursor = 0;
  for (const item of normalized) {
    cursor += item.weight;
    if (bucket < cursor) return item;
  }
  return normalized[normalized.length - 1];
};

const evaluateFlag = (flagKey, userId, definition) => {
  const rollout = Math.max(0, Math.min(100, Number(definition?.rollout) || 0));
  if (!definition?.default) return false;
  if (rollout >= 100) return true;
  if (rollout <= 0) return false;
  return hashPercent(`flag:${flagKey}:${userId}`) < rollout;
};

export const evaluateFeatureFlags = ({ userId }) => {
  const flags = {};
  for (const [flagKey, definition] of Object.entries(FEATURE_FLAGS)) {
    flags[flagKey] = evaluateFlag(flagKey, userId, definition);
  }
  return flags;
};

export const evaluateExperiments = ({ userId }) => {
  const experiments = {};
  for (const [experimentKey, definition] of Object.entries(EXPERIMENTS)) {
    if (!definition?.enabled) continue;
    const variant = pickVariant(experimentKey, userId, definition.variants);
    if (!variant) continue;
    experiments[experimentKey] = {
      variant: variant.key,
      payload: variant.payload || {},
      description: definition.description || "",
    };
  }
  return experiments;
};

export const resolveUserFlags = ({ userId }) => ({
  flags: evaluateFeatureFlags({ userId }),
  experiments: evaluateExperiments({ userId }),
});

