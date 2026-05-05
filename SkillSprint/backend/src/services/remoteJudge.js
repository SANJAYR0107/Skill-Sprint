const getJudgeUrl = () => String(process.env.JUDGE_URL || "").trim();
const getJudgeApiKey = () => String(process.env.JUDGE_API_KEY || "").trim();
const getJudgeAuthHeader = () => String(process.env.JUDGE_AUTH_HEADER || "X-Auth-Token").trim();
const getJudgeRapidApiHost = () => String(process.env.JUDGE_RAPIDAPI_HOST || "").trim();
const getJudgeTimeoutMs = () => Number(process.env.JUDGE_TIMEOUT_MS || 10000);
const JUDGE_POLL_INTERVAL_MS = Number(process.env.JUDGE_POLL_INTERVAL_MS || 600);
const JUDGE_MAX_POLLS = Number(process.env.JUDGE_MAX_POLLS || 40);
const JUDGE_REQUEST_RETRIES = Number(process.env.JUDGE_REQUEST_RETRIES || 3);
const JUDGE_REQUEST_RETRY_DELAY_MS = Number(process.env.JUDGE_REQUEST_RETRY_DELAY_MS || 500);
const JUDGE_BASE64 = String(process.env.JUDGE_BASE64 || "true").toLowerCase() !== "false";
const LANG_CACHE_TTL_MS = Number(process.env.JUDGE_LANG_CACHE_TTL_MS || 10 * 60 * 1000);
const JUDGE_CPU_TIME_LIMIT = Number(process.env.JUDGE_CPU_TIME_LIMIT || 3);
const JUDGE_WALL_TIME_LIMIT = Number(process.env.JUDGE_WALL_TIME_LIMIT || 8);
const JUDGE_STACK_LIMIT_KB = Number(process.env.JUDGE_STACK_LIMIT_KB || 128000);
const JUDGE_MAX_THREADS = Number(process.env.JUDGE_MAX_THREADS || 64);
const JUDGE_STACK_LIMIT_JAVA_KB = Number(process.env.JUDGE_STACK_LIMIT_JAVA_KB || 16384);
const JUDGE_MAX_THREADS_JAVA = Number(process.env.JUDGE_MAX_THREADS_JAVA || 16);
const JUDGE_MEMORY_LIMIT_KB = Number(process.env.JUDGE_MEMORY_LIMIT_KB || 262144);
const JUDGE_MEMORY_LIMIT_JAVA_KB = Number(
  process.env.JUDGE_MEMORY_LIMIT_JAVA_KB || 786432
);
const JUDGE_JAVA_COMPILER_OPTIONS =
  process.env.JUDGE_JAVA_COMPILER_OPTIONS ||
  "-J-XX:+UseSerialGC -J-Xms16m -J-Xmx96m -J-XX:MaxMetaspaceSize=96m -J-XX:ReservedCodeCacheSize=64m -J-XX:CICompilerCount=2 -J-XX:ActiveProcessorCount=1";
const JUDGE_JAVA_COMMAND_LINE_ARGS =
  process.env.JUDGE_JAVA_COMMAND_LINE_ARGS ||
  "-XX:+UseSerialGC -Xms16m -Xmx96m -Xss256k -XX:MaxMetaspaceSize=96m -XX:ReservedCodeCacheSize=64m -XX:CICompilerCount=2 -XX:ActiveProcessorCount=1";

const languageCache = {
  list: null,
  fetchedAt: 0,
};

const DEFAULT_LANGUAGE_IDS = {
  python: 71,
  java: 62,
  cpp: 54,
  c: 50,
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const encode = (value) =>
  JUDGE_BASE64 ? Buffer.from(String(value || ""), "utf8").toString("base64") : String(value || "");

const decode = (value) => {
  if (!value) return "";
  if (!JUDGE_BASE64) return String(value);
  try {
    return Buffer.from(String(value), "base64").toString("utf8");
  } catch {
    return String(value);
  }
};

const buildHeaders = () => {
  const judgeApiKey = getJudgeApiKey();
  const judgeAuthHeader = getJudgeAuthHeader();
  const judgeRapidApiHost = getJudgeRapidApiHost();
  const headers = { "Content-Type": "application/json" };
  if (judgeApiKey && judgeAuthHeader) {
    headers[judgeAuthHeader] = judgeApiKey;
  }
  if (judgeRapidApiHost) {
    headers["X-RapidAPI-Host"] = judgeRapidApiHost;
  }
  return headers;
};

const fetchJson = async (url, options = {}) => {
  const judgeUrl = getJudgeUrl();
  if (!judgeUrl) {
    return { ok: false, error: "JUDGE_URL is not configured." };
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), getJudgeTimeoutMs());
  try {
    const res = await fetch(url, {
      ...options,
      headers: { ...buildHeaders(), ...(options.headers || {}) },
      signal: controller.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, error: data?.error || `Judge error (${res.status})`, status: res.status };
    }
    return data;
  } catch (err) {
    const isAbort = err?.name === "AbortError";
    if (isAbort) {
      return { ok: false, error: "Judge timed out." };
    }
    const message = String(err?.message || "Judge failed.");
    const isLocalJudge = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(judgeUrl);
    if (message.toLowerCase().includes("fetch failed") && isLocalJudge) {
      return {
        ok: false,
        error:
          `Cannot reach judge at ${judgeUrl}. ` +
          "Start the judge service (infra/judge0) and ensure Docker is running.",
      };
    }
    return { ok: false, error: message };
  } finally {
    clearTimeout(timeout);
  }
};

const normalizeName = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9+]+/g, " ")
    .trim();

const getLanguages = async () => {
  const judgeUrl = getJudgeUrl();
  if (!judgeUrl) {
    return { ok: false, error: "JUDGE_URL is not configured." };
  }
  const now = Date.now();
  if (languageCache.list && now - languageCache.fetchedAt < LANG_CACHE_TTL_MS) {
    return { ok: true, list: languageCache.list };
  }
  const data = await fetchJson(`${judgeUrl}/languages`);
  if (data?.ok === false) {
    return { ok: false, error: data.error || "Failed to load judge languages." };
  }
  const list = Array.isArray(data)
    ? data
    : Array.isArray(data?.languages)
    ? data.languages
    : Array.isArray(data?.data)
    ? data.data
    : null;
  if (!Array.isArray(list)) {
    return { ok: false, error: "Judge returned an invalid language list." };
  }
  languageCache.list = list;
  languageCache.fetchedAt = now;
  return { ok: true, list };
};

const pickLangFromEnv = (key) => {
  const value = process.env[key];
  if (!value) return null;
  const id = Number(value);
  return Number.isFinite(id) ? id : null;
};

const resolveLanguageId = async (language) => {
  if (!language) return { id: null, error: "Language is required." };
  const raw = String(language || "").trim().toLowerCase();
  const lower =
    raw === "c++" ? "cpp" : raw === "python3" || raw === "py" ? "python" : raw;
  const envKey =
    lower === "python"
      ? "JUDGE_LANG_PYTHON"
      : lower === "java"
      ? "JUDGE_LANG_JAVA"
      : lower === "cpp" || lower === "c++"
      ? "JUDGE_LANG_CPP"
      : lower === "c"
      ? "JUDGE_LANG_C"
      : null;
  const envLanguageId = envKey ? pickLangFromEnv(envKey) : null;
  if (envLanguageId) {
    return { id: envLanguageId };
  }

  const langs = await getLanguages();
  if (!langs?.ok) {
    const fallbackId = DEFAULT_LANGUAGE_IDS[lower] || null;
    if (fallbackId) return { id: fallbackId };
    return { id: null, error: langs?.error || "Failed to load judge languages." };
  }
  const list = langs.list;

  const normalized = normalizeName(lower);
  const entries = list.map((entry) => ({
    id: Number(entry?.id ?? entry?.language_id ?? entry?.value),
    name: normalizeName(entry?.name || entry?.language || entry?.label || ""),
    raw: entry?.name || entry?.language || entry?.label || "",
  }));
  const validEntries = entries.filter((entry) => Number.isFinite(entry.id));

  const matchByRegex = (regex) => validEntries.find((entry) => regex.test(entry.name));

  if (lower === "cpp" || lower === "c++") {
    return { id: matchByRegex(/^c\+\+/)?.id || matchByRegex(/cpp/)?.id || null };
  }
  if (lower === "c") {
    const cMatch = validEntries.find(
      (entry) => /^c\b/.test(entry.name) && !entry.name.includes("c++")
    );
    return { id: cMatch?.id || null };
  }

  if (lower === "python") {
    return { id: matchByRegex(/^python/)?.id || null };
  }
  if (lower === "java") {
    return { id: matchByRegex(/^java\b/)?.id || null };
  }

  const fallback = validEntries.find((entry) => entry.name.includes(normalized));
  return { id: fallback?.id || null };
};

const normalizeLanguage = (language) => {
  const lower = String(language || "").toLowerCase();
  if (lower === "c++") return "cpp";
  return lower;
};

const buildExecutionLimits = (language) => {
  const lang = normalizeLanguage(language);
  const memory =
    lang === "java" ? JUDGE_MEMORY_LIMIT_JAVA_KB : JUDGE_MEMORY_LIMIT_KB;
  const stack = lang === "java" ? JUDGE_STACK_LIMIT_JAVA_KB : JUDGE_STACK_LIMIT_KB;
  const maxThreads = lang === "java" ? JUDGE_MAX_THREADS_JAVA : JUDGE_MAX_THREADS;
  const limits = {
    cpu_time_limit: JUDGE_CPU_TIME_LIMIT,
    wall_time_limit: JUDGE_WALL_TIME_LIMIT,
    memory_limit: memory,
    stack_limit: stack,
    max_processes_and_or_threads: maxThreads,
  };
  if (lang === "java") {
    limits.compiler_options = JUDGE_JAVA_COMPILER_OPTIONS;
    limits.command_line_arguments = JUDGE_JAVA_COMMAND_LINE_ARGS;
  }
  return limits;
};

const isFinished = (submission) => {
  const id = submission?.status?.id;
  if (typeof id !== "number") return false;
  return id >= 3;
};

const isAccepted = (submission) => {
  const id = submission?.status?.id;
  const desc = String(submission?.status?.description || "").toLowerCase();
  return id === 3 || desc === "accepted";
};

const isTimeout = (submission) => {
  const desc = String(submission?.status?.description || "").toLowerCase();
  return desc.includes("time limit");
};

const isRateLimited = (payload) => {
  const status = payload?.status;
  if (status === 429 || status === 503) return true;
  const msg = String(payload?.error || "").toLowerCase();
  return msg.includes("rate") || msg.includes("limit");
};

const isRetryableJudgeError = (payload) => {
  if (!payload || payload.ok !== false) return false;
  const status = payload?.status;
  if (status === 429 || status === 502 || status === 503 || status === 504) return true;
  const message = String(payload?.error || "").toLowerCase();
  if (message.includes("timed out")) return true;
  if (message.includes("fetch failed")) return true;
  if (message.includes("cannot reach judge")) return true;
  return false;
};

const withJudgeRetries = async (requestFn, maxRetries = JUDGE_REQUEST_RETRIES) => {
  let attempts = 0;
  let last = null;
  while (attempts <= maxRetries) {
    last = await requestFn();
    if (!isRetryableJudgeError(last)) {
      return last;
    }
    attempts += 1;
    if (attempts > maxRetries) break;
    await sleep(JUDGE_REQUEST_RETRY_DELAY_MS * attempts);
  }
  return last;
};

const createBatch = async (submissions) => {
  const judgeUrl = getJudgeUrl();
  const query = `base64_encoded=${JUDGE_BASE64 ? "true" : "false"}&wait=false`;
  const payload = { submissions };
  return withJudgeRetries(() =>
    fetchJson(`${judgeUrl}/submissions/batch?${query}`, {
      method: "POST",
      body: JSON.stringify(payload),
    })
  );
};

const getBatch = async (tokens) => {
  const judgeUrl = getJudgeUrl();
  const query = `base64_encoded=${JUDGE_BASE64 ? "true" : "false"}&tokens=${tokens.join(",")}`;
  return withJudgeRetries(
    () => fetchJson(`${judgeUrl}/submissions/batch?${query}`, { method: "GET" }),
    1
  );
};

const createSubmission = async (payload) => {
  const judgeUrl = getJudgeUrl();
  const query = `base64_encoded=${JUDGE_BASE64 ? "true" : "false"}&wait=false`;
  return withJudgeRetries(() =>
    fetchJson(`${judgeUrl}/submissions?${query}`, {
      method: "POST",
      body: JSON.stringify(payload),
    })
  );
};

const getSubmission = async (token) => {
  const judgeUrl = getJudgeUrl();
  const query = `base64_encoded=${JUDGE_BASE64 ? "true" : "false"}`;
  return withJudgeRetries(
    () => fetchJson(`${judgeUrl}/submissions/${token}?${query}`, { method: "GET" }),
    1
  );
};

const pollSubmissionUntilFinished = async (token) => {
  for (let attempt = 0; attempt < JUDGE_MAX_POLLS; attempt += 1) {
    const status = await getSubmission(token);
    if (status?.ok === false) {
      if (isRateLimited(status)) {
        await sleep(JUDGE_POLL_INTERVAL_MS);
        continue;
      }
      return { ok: false, error: status.error || "Failed to fetch submission." };
    }
    if (status && isFinished(status)) {
      return { ok: true, submission: status };
    }
    await sleep(JUDGE_POLL_INTERVAL_MS);
  }
  return { ok: false, error: "Judge timed out waiting for results." };
};

const extractTokens = (payload) => {
  if (Array.isArray(payload)) {
    return payload.map((item) => item?.token).filter(Boolean);
  }
  if (Array.isArray(payload?.tokens)) return payload.tokens;
  if (Array.isArray(payload?.submissions)) {
    return payload.submissions.map((item) => item?.token).filter(Boolean);
  }
  return [];
};

const runRemoteWithTestsSequential = async ({ language, languageId, source, testcases }) => {
  const limits = buildExecutionLimits(language);
  const results = [];

  for (const test of testcases || []) {
    const payload = {
      language_id: languageId,
      source_code: encode(source),
      stdin: encode(test.input || ""),
      expected_output: encode(test.output || ""),
      ...limits,
    };

    const created = await createSubmission(payload);
    if (!created || created.ok === false) {
      return { ok: false, error: created?.error || "Failed to create submission." };
    }
    const token = created?.token;
    if (!token) {
      return { ok: false, error: "Judge returned no token." };
    }

    const polled = await pollSubmissionUntilFinished(token);
    if (!polled.ok) {
      return { ok: false, error: polled.error };
    }

    const submission = polled.submission || {};
    const stdout = decode(submission.stdout || "");
    const stderr = decode(submission.stderr || "");
    const compile = decode(submission.compile_output || "");
    const message = decode(submission.message || "");
    const error = isAccepted(submission) ? "" : compile || stderr || message || "Failed";
    results.push({
      input: String(test?.input || ""),
      expected: String(test?.output || ""),
      output: stdout,
      passed: isAccepted(submission),
      error,
    });
  }

  return { ok: true, results };
};

export const runRemoteWithTests = async ({ language, source, testcases }) => {
  if (!getJudgeUrl()) return { ok: false, error: "JUDGE_URL is not configured." };
  const languageInfo = await resolveLanguageId(language);
  const languageId = languageInfo?.id || null;
  if (!languageId) {
    return {
      ok: false,
      error: languageInfo?.error || "Unsupported language on judge.",
    };
  }

  const limits = buildExecutionLimits(language);
  const submissions = (testcases || []).map((test) => ({
    language_id: languageId,
    source_code: encode(source),
    stdin: encode(test.input || ""),
    expected_output: encode(test.output || ""),
    ...limits,
  }));

  const batchRes = await createBatch(submissions);
  if (!batchRes || batchRes.ok === false) {
    if (isRateLimited(batchRes) || String(batchRes?.error || "").includes("Judge error (503)")) {
      return runRemoteWithTestsSequential({ language, languageId, source, testcases });
    }
    return { ok: false, error: batchRes?.error || "Failed to create judge batch." };
  }

  const tokens = extractTokens(batchRes);
  if (!tokens.length) {
    return runRemoteWithTestsSequential({ language, languageId, source, testcases });
  }

  let resultsPayload = null;
  for (let attempt = 0; attempt < JUDGE_MAX_POLLS; attempt += 1) {
    const batchStatus = await getBatch(tokens);
    if (batchStatus?.ok === false) {
      if (isRateLimited(batchStatus)) {
        await sleep(JUDGE_POLL_INTERVAL_MS);
        continue;
      }
      return { ok: false, error: batchStatus.error || "Failed to fetch judge results." };
    }
    const items = Array.isArray(batchStatus) ? batchStatus : batchStatus?.submissions;
    if (Array.isArray(items) && items.length === tokens.length && items.every(isFinished)) {
      resultsPayload = items;
      break;
    }
    await sleep(JUDGE_POLL_INTERVAL_MS);
  }

  if (!resultsPayload) {
    return { ok: false, error: "Judge timed out waiting for results." };
  }

  const byToken = new Map(resultsPayload.map((item) => [item?.token, item]));
  const results = tokens.map((token, index) => {
    const submission = byToken.get(token) || {};
    const stdout = decode(submission.stdout || "");
    const stderr = decode(submission.stderr || "");
    const compile = decode(submission.compile_output || "");
    const message = decode(submission.message || "");
    const error = isAccepted(submission) ? "" : compile || stderr || message || "Failed";
    const expected = String(testcases?.[index]?.output || "");
    return {
      input: String(testcases?.[index]?.input || ""),
      expected,
      output: stdout,
      passed: isAccepted(submission),
      error,
    };
  });

  return { ok: true, results };
};

export const runRemoteOnce = async ({ language, source, input }) => {
  if (!getJudgeUrl()) return { ok: false, error: "JUDGE_URL is not configured." };
  const languageInfo = await resolveLanguageId(language);
  const languageId = languageInfo?.id || null;
  if (!languageId) {
    return {
      ok: false,
      error: languageInfo?.error || "Unsupported language on judge.",
    };
  }

  const limits = buildExecutionLimits(language);
  const payload = {
    language_id: languageId,
    source_code: encode(source),
    stdin: encode(input || ""),
    ...limits,
  };

  const created = await createSubmission(payload);
  if (!created || created.ok === false) {
    return { ok: false, error: created?.error || "Failed to create submission." };
  }

  const token = created?.token;
  if (!token) {
    return { ok: false, error: "Judge returned no token." };
  }

  const polled = await pollSubmissionUntilFinished(token);
  if (!polled.ok) return { ok: false, error: polled.error };
  const submission = polled.submission || {};

  const stdout = decode(submission.stdout || "");
  const stderr = decode(submission.stderr || "");
  const compile = decode(submission.compile_output || "");
  const message = decode(submission.message || "");
  return {
    ok: true,
    output: stdout,
    error: compile || stderr || message || "",
    timedOut: isTimeout(submission),
  };
};
