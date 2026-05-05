import { jest } from "@jest/globals";
import { getRunnerModeInfo } from "../src/config/runnerMode.js";
import runnerGuard from "../src/middleware/runnerGuard.js";

describe("runner mode resolution", () => {
  const originalMode = process.env.RUNNER_MODE;

  afterEach(() => {
    if (typeof originalMode === "string") {
      process.env.RUNNER_MODE = originalMode;
    } else {
      delete process.env.RUNNER_MODE;
    }
  });

  it("defaults to disabled when RUNNER_MODE is not set", () => {
    delete process.env.RUNNER_MODE;
    const modeInfo = getRunnerModeInfo();
    expect(modeInfo.mode).toBe("disabled");
    expect(modeInfo.valid).toBe(true);
    expect(modeInfo.error).toBe("");
  });

  it("maps sandbox mode to remote", () => {
    process.env.RUNNER_MODE = "sandbox";
    const modeInfo = getRunnerModeInfo();
    expect(modeInfo.mode).toBe("remote");
    expect(modeInfo.valid).toBe(true);
    expect(modeInfo.error).toBe("");
  });

  it("returns a fail-safe disabled mode for invalid values", () => {
    process.env.RUNNER_MODE = "sandbx";
    const modeInfo = getRunnerModeInfo();
    expect(modeInfo.mode).toBe("disabled");
    expect(modeInfo.valid).toBe(false);
    expect(modeInfo.error).toContain('Invalid RUNNER_MODE "sandbx"');
  });
});

describe("runner guard", () => {
  const originalMode = process.env.RUNNER_MODE;

  afterEach(() => {
    if (typeof originalMode === "string") {
      process.env.RUNNER_MODE = originalMode;
    } else {
      delete process.env.RUNNER_MODE;
    }
  });

  const createRes = () => {
    const res = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
  };

  it("rejects invalid runner mode values", () => {
    process.env.RUNNER_MODE = "not-a-mode";
    const req = { ip: "127.0.0.1" };
    const res = createRes();
    const next = jest.fn();

    runnerGuard(req, res, next);

    expect(res.status).toHaveBeenCalledWith(503);
    expect(next).not.toHaveBeenCalled();
  });

  it("allows sandbox alias mode for non-local IPs", () => {
    process.env.RUNNER_MODE = "sandbox";
    const req = { ip: "203.0.113.10" };
    const res = createRes();
    const next = jest.fn();

    runnerGuard(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });

  it("blocks non-local requests when mode is local", () => {
    process.env.RUNNER_MODE = "local";
    const req = { ip: "203.0.113.10" };
    const res = createRes();
    const next = jest.fn();

    runnerGuard(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
  });
});
