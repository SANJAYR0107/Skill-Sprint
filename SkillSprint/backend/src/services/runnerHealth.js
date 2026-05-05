import { getRunnerModeInfo } from "../config/runnerMode.js";

const getJudgeUrl = () => String(process.env.JUDGE_URL || "").trim();
const getJudgeApiKey = () => String(process.env.JUDGE_API_KEY || "").trim();
const getJudgeAuthHeader = () => String(process.env.JUDGE_AUTH_HEADER || "X-Auth-Token").trim();
const getJudgeTimeoutMs = () => Number(process.env.JUDGE_TIMEOUT_MS || 10000);
const maskToken = (value = "") => {
  const raw = String(value || "").trim();
  if (!raw) return "";
  if (raw.length <= 8) return "***";
  return `${raw.slice(0, 4)}...${raw.slice(-4)}`;
};

const isLoopback = (value = "") =>
  /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(String(value));

const toPublicJudgeUrl = (value = "") => {
  if (!value) return "";
  if (isLoopback(value)) return "";
  return value;
};

const pingRemoteJudge = async () => {
  const judgeUrl = getJudgeUrl();
  const judgeApiKey = getJudgeApiKey();
  const judgeAuthHeader = getJudgeAuthHeader();
  if (!judgeUrl) {
    return {
      configured: false,
      reachable: false,
      status: null,
      latencyMs: null,
      error: "JUDGE_URL is not configured.",
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), getJudgeTimeoutMs());
  const started = Date.now();
  try {
    const headers = {};
    if (judgeApiKey && judgeAuthHeader) {
      headers[judgeAuthHeader] = judgeApiKey;
    }

    const res = await fetch(`${judgeUrl}/languages`, {
      method: "GET",
      headers,
      signal: controller.signal,
    });
    const latencyMs = Date.now() - started;
    if (!res.ok) {
      return {
        configured: true,
        reachable: false,
        status: res.status,
        latencyMs,
        error: `Judge responded with status ${res.status}.`,
      };
    }
    return {
      configured: true,
      reachable: true,
      status: res.status,
      latencyMs,
      error: "",
    };
  } catch (error) {
    const isAbort = error?.name === "AbortError";
    return {
      configured: true,
      reachable: false,
      status: null,
      latencyMs: Date.now() - started,
      error: isAbort
        ? "Judge health check timed out."
        : `${String(error?.message || "Judge unreachable.")} (authHeader=${judgeAuthHeader || "none"}, apiKey=${maskToken(judgeApiKey)})`,
    };
  } finally {
    clearTimeout(timeout);
  }
};

export const getRunnerHealth = async () => {
  const modeInfo = getRunnerModeInfo();
  const mode = modeInfo.mode;

  const base = {
    ok: false,
    modeInfo,
    mode,
    timestamp: new Date().toISOString(),
    judge: {
      configured: false,
      reachable: false,
      status: null,
      latencyMs: null,
      error: "",
      publicUrl: toPublicJudgeUrl(getJudgeUrl()),
    },
  };

  if (!modeInfo.valid) {
    return {
      ...base,
      ok: false,
    };
  }

  if (mode === "disabled") {
    return {
      ...base,
      ok: false,
      judge: {
        ...base.judge,
        error: "Runner mode is disabled.",
      },
    };
  }

  if (mode === "local") {
    return {
      ...base,
      ok: true,
      judge: {
        ...base.judge,
        error: "",
      },
    };
  }

  const judge = await pingRemoteJudge();
  return {
    ...base,
    ok: Boolean(judge.reachable),
    judge: {
      ...judge,
      publicUrl: toPublicJudgeUrl(getJudgeUrl()),
    },
  };
};
