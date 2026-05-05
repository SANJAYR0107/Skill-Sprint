import { getRunnerModeInfo } from "../config/runnerMode.js";

const isLocalIp = (ip) => {
  if (!ip) return false;
  return (
    ip === "127.0.0.1" ||
    ip === "::1" ||
    ip === "::ffff:127.0.0.1"
  );
};

const runnerGuard = (req, res, next) => {
  const modeInfo = getRunnerModeInfo();
  if (!modeInfo.valid) {
    return res.status(503).json({ error: modeInfo.error });
  }
  const mode = modeInfo.mode;
  if (mode === "disabled") {
    return res.status(503).json({ error: "Code runner is disabled." });
  }
  if (mode === "local" && !isLocalIp(req.ip)) {
    return res.status(403).json({ error: "Code runner is restricted to local requests." });
  }
  return next();
};

export default runnerGuard;
