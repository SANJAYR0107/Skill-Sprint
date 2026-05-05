const VALID_RUNNER_MODES = new Set(["disabled", "local", "remote"]);
const RUNNER_MODE_ALIASES = new Map([
  ["sandbox", "remote"],
  ["judge0", "remote"],
]);

const normalizeRunnerMode = (value) => String(value || "").trim().toLowerCase();

const buildInvalidModeError = (rawMode) =>
  `Invalid RUNNER_MODE "${rawMode}". Use disabled, local, remote, or sandbox.`;

export const getRunnerModeInfo = () => {
  const rawMode = normalizeRunnerMode(process.env.RUNNER_MODE || "disabled");
  const resolvedMode = RUNNER_MODE_ALIASES.get(rawMode) || rawMode;
  const valid = VALID_RUNNER_MODES.has(resolvedMode);
  return {
    rawMode,
    mode: valid ? resolvedMode : "disabled",
    valid,
    error: valid ? "" : buildInvalidModeError(rawMode),
  };
};

export const getRunnerMode = () => getRunnerModeInfo().mode;
