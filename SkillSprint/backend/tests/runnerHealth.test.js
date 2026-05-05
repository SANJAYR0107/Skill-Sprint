import { jest } from "@jest/globals";

const makeFetchResponse = (status, payload) => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => payload,
});

describe("runner health", () => {
  const originalEnv = {
    RUNNER_MODE: process.env.RUNNER_MODE,
    JUDGE_URL: process.env.JUDGE_URL,
    JUDGE_API_KEY: process.env.JUDGE_API_KEY,
    JUDGE_AUTH_HEADER: process.env.JUDGE_AUTH_HEADER,
  };
  const originalFetch = global.fetch;

  beforeEach(() => {
    jest.resetModules();
    process.env.RUNNER_MODE = "remote";
    process.env.JUDGE_URL = "http://judge.test";
    process.env.JUDGE_API_KEY = "token";
    process.env.JUDGE_AUTH_HEADER = "X-Auth-Token";
    global.fetch = jest.fn();
  });

  afterEach(() => {
    for (const [key, value] of Object.entries(originalEnv)) {
      if (typeof value === "string") process.env[key] = value;
      else delete process.env[key];
    }
    global.fetch = originalFetch;
  });

  it("returns ok=true when remote judge is reachable", async () => {
    global.fetch.mockResolvedValueOnce(makeFetchResponse(200, [{ id: 71, name: "Python" }]));
    const { getRunnerHealth } = await import("../src/services/runnerHealth.js");
    const health = await getRunnerHealth();
    expect(health.ok).toBe(true);
    expect(health.mode).toBe("remote");
    expect(health.judge.reachable).toBe(true);
    expect(global.fetch).toHaveBeenCalledWith(
      "http://judge.test/languages",
      expect.objectContaining({
        method: "GET",
        headers: { "X-Auth-Token": "token" },
      })
    );
  });

  it("returns ok=false when remote judge is unavailable", async () => {
    global.fetch.mockResolvedValueOnce(makeFetchResponse(401, { error: "Unauthorized" }));
    const { getRunnerHealth } = await import("../src/services/runnerHealth.js");
    const health = await getRunnerHealth();
    expect(health.ok).toBe(false);
    expect(health.mode).toBe("remote");
    expect(health.judge.reachable).toBe(false);
    expect(health.judge.status).toBe(401);
  });

  it("returns ok=true in local mode without judge", async () => {
    process.env.RUNNER_MODE = "local";
    delete process.env.JUDGE_URL;
    const { getRunnerHealth } = await import("../src/services/runnerHealth.js");
    const health = await getRunnerHealth();
    expect(health.ok).toBe(true);
    expect(health.mode).toBe("local");
    expect(health.judge.reachable).toBe(false);
    expect(global.fetch).not.toHaveBeenCalled();
  });
});
