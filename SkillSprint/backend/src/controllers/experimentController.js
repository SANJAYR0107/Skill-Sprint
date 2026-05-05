import AnalyticsEvent from "../models/AnalyticsEvent.js";
import { resolveUserFlags } from "../services/experimentation.js";

export const getMyExperimentConfig = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const resolved = resolveUserFlags({ userId });
    return res.json({
      ok: true,
      userId,
      flags: resolved.flags,
      experiments: resolved.experiments,
      evaluatedAt: new Date().toISOString(),
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const trackExperimentExposure = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const experimentKey = String(req.body?.experimentKey || "").trim();
    if (!experimentKey) {
      return res.status(400).json({ error: "experimentKey is required." });
    }

    const resolved = resolveUserFlags({ userId });
    const assigned = resolved.experiments?.[experimentKey];
    if (!assigned) {
      return res.status(400).json({ error: "Experiment not assigned for this user." });
    }

    const variant = String(req.body?.variant || "").trim() || assigned.variant;
    if (variant !== assigned.variant) {
      return res.status(400).json({ error: "Variant mismatch for user assignment." });
    }

    const page = String(req.body?.page || "").slice(0, 140);
    const sessionId = String(req.body?.sessionId || "").slice(0, 80);
    const payload =
      req.body?.payload && typeof req.body.payload === "object" ? req.body.payload : {};

    await AnalyticsEvent.create({
      userId,
      eventName: "experiment_exposure",
      page,
      sessionId,
      payload: {
        experimentKey,
        variant,
        ...payload,
      },
    });

    return res.status(201).json({ ok: true });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

