import { runCodeOnce, runCodeWithTests } from "../services/codeRunner.js";

export const runMockCode = async (req, res) => {
  const { language, source, testcases, problemSlug } = req.body || {};

  const result = await runCodeWithTests({ language, source, testcases, problemSlug });
  if (!result.ok) {
    const status = result.phase === "compile" ? 200 : 400;
    return res.status(status).json({
      ok: false,
      phase: result.phase,
      error: result.error || "Failed to run tests.",
    });
  }
  return res.json({ ok: true, results: result.results || [] });
};

export const runMockSingle = async (req, res) => {
  const { language, source, input, problemSlug } = req.body || {};

  const result = await runCodeOnce({ language, source, input, problemSlug });
  if (!result.ok) {
    const status = result.phase === "compile" ? 200 : 400;
    return res.status(status).json({
      ok: false,
      phase: result.phase,
      error: result.error || "Failed to run code.",
    });
  }
  return res.json({
    ok: true,
    output: result.output || "",
    error: result.error || "",
    timedOut: result.timedOut,
  });
};
