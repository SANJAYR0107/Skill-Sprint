import client from "prom-client";

const parseBoolean = (value, fallback) => {
  if (typeof value !== "string") return fallback;
  const normalized = value.trim().toLowerCase();
  if (["1", "true", "yes", "on"].includes(normalized)) return true;
  if (["0", "false", "no", "off"].includes(normalized)) return false;
  return fallback;
};

const getMetricsEnabled = () =>
  parseBoolean(process.env.METRICS_ENABLED, process.env.NODE_ENV === "production");

const registry = new client.Registry();
client.collectDefaultMetrics({
  register: registry,
  prefix: "skillsprint_",
});

const httpRequestDurationSeconds = new client.Histogram({
  name: "skillsprint_http_request_duration_seconds",
  help: "HTTP request duration in seconds",
  labelNames: ["method", "route", "status_code"],
  buckets: [0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5],
  registers: [registry],
});

const httpRequestsTotal = new client.Counter({
  name: "skillsprint_http_requests_total",
  help: "Total number of HTTP requests",
  labelNames: ["method", "route", "status_code"],
  registers: [registry],
});

const http5xxTotal = new client.Counter({
  name: "skillsprint_http_5xx_total",
  help: "Total number of 5xx HTTP responses",
  labelNames: ["method", "route", "status_code"],
  registers: [registry],
});

const judgeQueueDepthGauge = new client.Gauge({
  name: "skillsprint_judge_queue_depth",
  help: "Current judge queue depth",
  labelNames: ["driver"],
  registers: [registry],
});

const judgeActiveJobsGauge = new client.Gauge({
  name: "skillsprint_judge_active_jobs",
  help: "Current number of active judge workers/jobs",
  labelNames: ["driver"],
  registers: [registry],
});

const judgeJobFailuresTotal = new client.Counter({
  name: "skillsprint_judge_job_failures_total",
  help: "Total number of failed judge jobs",
  labelNames: ["driver"],
  registers: [registry],
});

let queueStatsProvider = null;

const normalizePath = (pathValue) =>
  String(pathValue || "/")
    .replace(/\/\d+(\b|\/)/g, "/:id$1")
    .replace(/\/[0-9a-f]{12,}(\b|\/)/gi, "/:id$1")
    .replace(/\/[^/]{24}(\b|\/)/g, "/:id$1");

const getRouteLabel = (req) => {
  const base = req.baseUrl || "";
  if (req.route?.path) return normalizePath(`${base}${req.route.path}`);
  if (req.path) return normalizePath(req.path);
  return "unknown";
};

export const isMetricsEnabled = () => getMetricsEnabled();

export const setQueueStatsProvider = (providerFn) => {
  queueStatsProvider = typeof providerFn === "function" ? providerFn : null;
};

export const updateQueueMetrics = async () => {
  if (!queueStatsProvider) return;
  try {
    const stats = await queueStatsProvider();
    const driver = String(stats?.driver || "unknown");
    judgeQueueDepthGauge.set({ driver }, Number(stats?.queued || 0));
    judgeActiveJobsGauge.set({ driver }, Number(stats?.activeWorkers || 0));
  } catch {
    // Metrics should never break request flow.
  }
};

export const incrementJudgeJobFailureCounter = (driver = "unknown") => {
  judgeJobFailuresTotal.inc({ driver: String(driver) });
};

export const metricsMiddleware = (req, res, next) => {
  if (!getMetricsEnabled() || req.path === "/metrics") return next();

  const started = process.hrtime.bigint();
  res.on("finish", () => {
    const elapsedNs = process.hrtime.bigint() - started;
    const durationSeconds = Number(elapsedNs) / 1e9;
    const labels = {
      method: req.method,
      route: getRouteLabel(req),
      status_code: String(res.statusCode),
    };
    httpRequestsTotal.inc(labels);
    httpRequestDurationSeconds.observe(labels, durationSeconds);
    if (res.statusCode >= 500) {
      http5xxTotal.inc(labels);
    }
  });
  next();
};

const isAuthorized = (req) => {
  const requiredToken = String(process.env.METRICS_AUTH_TOKEN || "").trim();
  if (!requiredToken) return true;
  const headerToken = String(req.headers["x-metrics-token"] || "").trim();
  const bearer = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "").trim();
  return headerToken === requiredToken || bearer === requiredToken;
};

export const metricsHandler = async (req, res) => {
  if (!getMetricsEnabled()) {
    return res.status(404).json({ error: "Not found" });
  }
  if (!isAuthorized(req)) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  await updateQueueMetrics();
  res.setHeader("Content-Type", registry.contentType);
  const output = await registry.metrics();
  return res.status(200).send(output);
};

export const metricsRegistry = registry;
