import { runCodeWithTests } from "./codeRunner.js";

export const processJudgePayload = async (payload) => {
  return runCodeWithTests({
    language: payload?.language,
    source: payload?.source,
    testcases: Array.isArray(payload?.testcases) ? payload.testcases : [],
    problemSlug: payload?.problemSlug,
  });
};

