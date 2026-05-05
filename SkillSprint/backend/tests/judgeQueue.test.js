// Ensure memory driver by setting env before import
process.env.JUDGE_QUEUE_DRIVER = "memory";

import {
  configureJudgeQueueProcessor,
  enqueueJudgeJob,
  getJudgeJob,
  getJudgeQueueStats,
  getJudgeQueueRuntime,
  shutdownJudgeQueue,
} from "../src/services/judgeQueue.js";

describe("judgeQueue memory driver", () => {
  afterEach(async () => {
    try {
      await shutdownJudgeQueue();
    } catch {
      // ignore
    }
  });

  it("configureJudgeQueueProcessor validates input", () => {
    expect(() => configureJudgeQueueProcessor(null)).toThrow();
    const res = configureJudgeQueueProcessor(async (p) => ({ ok: true, p }));
    expect(res.ok).toBeTruthy();
  });

  it("enqueueJudgeJob processes job and returns result when waitForResult true", async () => {
    configureJudgeQueueProcessor(async (payload) => {
      return { result: `ok:${payload.language}` };
    });
    const payload = { language: "js", source: "console.log(1)", testcases: [] };
    const r = await enqueueJudgeJob(payload, { waitForResult: true, timeoutMs: 5000 });
    expect(r.jobId).toBeDefined();
    expect(r.result).toBeDefined();
  });

  it("enqueueJudgeJob accepts fire-and-forget when waitForResult false", async () => {
    const payload = { language: "js", source: "console.log(1)", testcases: [] };
    const r = await enqueueJudgeJob(payload, { waitForResult: false });
    expect(r.jobId).toBeDefined();
    expect(r.accepted).toBeTruthy();
  });

  it("getJudgeJob returns status object or null for unknown", async () => {
    const notFound = await getJudgeJob("no-such-id");
    expect(notFound).toBeNull();
    const payload = { language: "js", source: "console.log(1)", testcases: [] };
    const r = await enqueueJudgeJob(payload, { waitForResult: true, timeoutMs: 5000 });
    const j = await getJudgeJob(r.jobId);
    expect(j).toBeTruthy();
    expect(j.id).toBe(r.jobId);
  });

  it("getJudgeQueueStats and runtime report memory driver", async () => {
    const stats = await getJudgeQueueStats();
    const runtime = getJudgeQueueRuntime();
    expect(stats.driver).toBeDefined();
    expect(runtime.driver).toBeDefined();
  });
});
