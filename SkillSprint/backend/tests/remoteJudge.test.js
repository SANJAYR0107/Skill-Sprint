import { jest } from "@jest/globals";
import {
  runRemoteWithTests,
  runRemoteOnce,
} from "../src/services/remoteJudge.js";

describe("remoteJudge guards and error branches", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    delete process.env.JUDGE_URL;
  });

  it("runRemoteWithTests errors when JUDGE_URL missing", async () => {
    const r = await runRemoteWithTests({ language: "python", source: "print(1)", testcases: [] });
    expect(r.ok).toBeFalsy();
    expect(r.error).toMatch(/JUDGE_URL is not configured/i);
  });

  it("runRemoteOnce errors when JUDGE_URL missing or language unsupported", async () => {
    const r = await runRemoteOnce({ language: "", source: "1", input: "" });
    expect(r.ok).toBeFalsy();
  });
});
const makeFetchResponse = (status, payload) => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => payload,
});

describe("remoteJudge language resolution", () => {
  const originalEnv = {
    JUDGE_URL: process.env.JUDGE_URL,
    JUDGE_BASE64: process.env.JUDGE_BASE64,
    JUDGE_LANG_PYTHON: process.env.JUDGE_LANG_PYTHON,
    JUDGE_LANG_JAVA: process.env.JUDGE_LANG_JAVA,
    JUDGE_LANG_C: process.env.JUDGE_LANG_C,
    JUDGE_LANG_CPP: process.env.JUDGE_LANG_CPP,
    JUDGE_POLL_INTERVAL_MS: process.env.JUDGE_POLL_INTERVAL_MS,
    JUDGE_MAX_POLLS: process.env.JUDGE_MAX_POLLS,
  };
  const originalFetch = global.fetch;

  beforeEach(() => {
    jest.resetModules();
    process.env.JUDGE_URL = "http://judge.test";
    process.env.JUDGE_BASE64 = "false";
    process.env.JUDGE_LANG_PYTHON = "";
    process.env.JUDGE_LANG_JAVA = "";
    process.env.JUDGE_LANG_C = "";
    process.env.JUDGE_LANG_CPP = "";
    process.env.JUDGE_POLL_INTERVAL_MS = "1";
    process.env.JUDGE_MAX_POLLS = "2";
    global.fetch = jest.fn();
  });

  afterEach(() => {
    if (typeof originalEnv.JUDGE_URL === "string") process.env.JUDGE_URL = originalEnv.JUDGE_URL;
    else delete process.env.JUDGE_URL;
    if (typeof originalEnv.JUDGE_BASE64 === "string") {
      process.env.JUDGE_BASE64 = originalEnv.JUDGE_BASE64;
    } else {
      delete process.env.JUDGE_BASE64;
    }
    if (typeof originalEnv.JUDGE_LANG_PYTHON === "string") {
      process.env.JUDGE_LANG_PYTHON = originalEnv.JUDGE_LANG_PYTHON;
    } else {
      delete process.env.JUDGE_LANG_PYTHON;
    }
    if (typeof originalEnv.JUDGE_LANG_JAVA === "string") {
      process.env.JUDGE_LANG_JAVA = originalEnv.JUDGE_LANG_JAVA;
    } else {
      delete process.env.JUDGE_LANG_JAVA;
    }
    if (typeof originalEnv.JUDGE_LANG_C === "string") {
      process.env.JUDGE_LANG_C = originalEnv.JUDGE_LANG_C;
    } else {
      delete process.env.JUDGE_LANG_C;
    }
    if (typeof originalEnv.JUDGE_LANG_CPP === "string") {
      process.env.JUDGE_LANG_CPP = originalEnv.JUDGE_LANG_CPP;
    } else {
      delete process.env.JUDGE_LANG_CPP;
    }
    if (typeof originalEnv.JUDGE_POLL_INTERVAL_MS === "string") {
      process.env.JUDGE_POLL_INTERVAL_MS = originalEnv.JUDGE_POLL_INTERVAL_MS;
    } else {
      delete process.env.JUDGE_POLL_INTERVAL_MS;
    }
    if (typeof originalEnv.JUDGE_MAX_POLLS === "string") {
      process.env.JUDGE_MAX_POLLS = originalEnv.JUDGE_MAX_POLLS;
    } else {
      delete process.env.JUDGE_MAX_POLLS;
    }
    global.fetch = originalFetch;
  });

  it("uses /languages lookup when JUDGE_LANG_PYTHON is not configured", async () => {
    global.fetch
      .mockResolvedValueOnce(
        makeFetchResponse(200, [
          { id: 71, name: "Python (3.8.1)" },
          { id: 62, name: "Java (OpenJDK 13.0.1)" },
        ])
      )
      .mockResolvedValueOnce(makeFetchResponse(201, { token: "token-1" }))
      .mockResolvedValueOnce(
        makeFetchResponse(200, {
          status: { id: 3, description: "Accepted" },
          stdout: "ok",
          stderr: "",
          compile_output: "",
          message: "",
        })
      );

    const { runRemoteOnce } = await import("../src/services/remoteJudge.js");
    const result = await runRemoteOnce({
      language: "python",
      source: "print('ok')",
      input: "",
    });

    expect(result).toEqual({
      ok: true,
      output: "ok",
      error: "",
      timedOut: false,
    });
    expect(global.fetch).toHaveBeenNthCalledWith(
      1,
      "http://judge.test/languages",
      expect.any(Object)
    );
    expect(global.fetch).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining("http://judge.test/submissions?"),
      expect.objectContaining({ method: "POST" })
    );
  });

  it("accepts python3 alias and falls back to default judge language ids when /languages fails", async () => {
    global.fetch
      .mockResolvedValueOnce(makeFetchResponse(401, { error: "Unauthorized" }))
      .mockResolvedValueOnce(makeFetchResponse(201, { token: "token-1" }))
      .mockResolvedValueOnce(
        makeFetchResponse(200, {
          status: { id: 3, description: "Accepted" },
          stdout: "ok",
          stderr: "",
          compile_output: "",
          message: "",
        })
      );

    const { runRemoteOnce } = await import("../src/services/remoteJudge.js");
    const result = await runRemoteOnce({
      language: "python3",
      source: "print('ok')",
      input: "",
    });

    expect(result).toEqual({
      ok: true,
      output: "ok",
      error: "",
      timedOut: false,
    });

    const body = JSON.parse(global.fetch.mock.calls[1][1].body);
    expect(body.language_id).toBe(71);
  });

  it("retries transient 503 on submission create and then succeeds", async () => {
    global.fetch
      .mockResolvedValueOnce(
        makeFetchResponse(200, [{ id: 71, name: "Python (3.8.1)" }])
      )
      .mockResolvedValueOnce(makeFetchResponse(503, { error: "Rate limit exceeded" }))
      .mockResolvedValueOnce(makeFetchResponse(201, { token: "token-2" }))
      .mockResolvedValueOnce(
        makeFetchResponse(200, {
          status: { id: 3, description: "Accepted" },
          stdout: "ok",
          stderr: "",
          compile_output: "",
          message: "",
        })
      );

    const { runRemoteOnce } = await import("../src/services/remoteJudge.js");
    const result = await runRemoteOnce({
      language: "python",
      source: "print('ok')",
      input: "",
    });

    expect(result).toEqual({
      ok: true,
      output: "ok",
      error: "",
      timedOut: false,
    });
    expect(global.fetch).toHaveBeenCalledTimes(4);
  });
});
