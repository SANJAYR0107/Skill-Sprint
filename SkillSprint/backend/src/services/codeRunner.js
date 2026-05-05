import fs from "fs/promises";
import os from "os";
import path from "path";
import crypto from "crypto";
import { spawn } from "child_process";
import { runRemoteOnce, runRemoteWithTests } from "./remoteJudge.js";
import { wrapSourceForJudge } from "./wrapperBuilder.js";
import { getRunnerModeInfo } from "../config/runnerMode.js";

const TIMEOUT_MS = Number(process.env.RUNNER_TIMEOUT_MS || 3000);
const OUTPUT_LIMIT = Number(process.env.RUNNER_OUTPUT_LIMIT || 20000);
const MAX_SOURCE_CHARS = Number(process.env.RUNNER_MAX_SOURCE_CHARS || 20000);
const MAX_TESTCASES = Number(process.env.RUNNER_MAX_TESTCASES || 20);
const MAX_INPUT_CHARS = Number(process.env.RUNNER_MAX_INPUT_CHARS || 2000);
const MAX_TOTAL_INPUT_CHARS = Number(process.env.RUNNER_MAX_TOTAL_INPUT_CHARS || 20000);
const MAX_SINGLE_INPUT_CHARS = Number(process.env.RUNNER_MAX_SINGLE_INPUT_CHARS || 4000);
const REMOTE_FALLBACK_TO_LOCAL =
  String(process.env.RUNNER_REMOTE_FALLBACK_TO_LOCAL || "false").toLowerCase() === "true";
const ALLOWED_LANGUAGES = new Set(["python", "java", "c", "cpp"]);
const JAVA_CACHE_TTL_MS = 5 * 60 * 1000;
const javaCache = new Map();
let pythonRunConfigPromise = null;
const JAVA_REMOTE_FALLBACK_PATTERNS = [
  "Error occurred during initialization of VM",
  "Failed to allocate initial concurrent mark overflow mark stack",
  "No such file or directory @ rb_sysopen - /box/Main.java",
];
const JAVA_REMOTE_FALLBACK_REGEX = [/^Judge error \(\d{3}\)$/i];

const normalize = (value) =>
  value
    .toString()
    .replace(/\r\n/g, "\n")
    .trim();

const decodeHtml = (value = "") => {
  let next = value;
  let prev = "";
  while (next !== prev) {
    prev = next;
    next = next
      .replace(/&amp;lt;/g, "<")
      .replace(/&amp;gt;/g, ">")
      .replace(/&amp;amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&amp;/g, "&");
  }
  return next;
};

const normalizeLanguage = (language) => {
  const lower = String(language || "").toLowerCase();
  if (lower === "c++") return "cpp";
  return lower;
};

const shouldFallbackJavaFromRemoteTests = (result) => {
  if (!result) return false;
  if (result.ok === false) {
    const msg = String(result.error || "");
    const lower = msg.toLowerCase();
    if (lower.includes("timed out")) return true;
    if (JAVA_REMOTE_FALLBACK_REGEX.some((pattern) => pattern.test(msg))) return true;
    return JAVA_REMOTE_FALLBACK_PATTERNS.some((pattern) => msg.includes(pattern));
  }
  const rows = Array.isArray(result.results) ? result.results : [];
  if (!rows.length) return false;
  return rows.every((row) => {
    const msg = `${row?.output || ""}\n${row?.error || ""}`;
    const lower = msg.toLowerCase();
    if (lower.includes("timed out")) return true;
    return JAVA_REMOTE_FALLBACK_PATTERNS.some((pattern) => msg.includes(pattern));
  });
};

const shouldFallbackJavaFromRemoteOnce = (result) => {
  if (!result) return false;
  if (result.ok === false) {
    const msg = String(result.error || "");
    const lower = msg.toLowerCase();
    if (lower.includes("timed out")) return true;
    if (JAVA_REMOTE_FALLBACK_REGEX.some((pattern) => pattern.test(msg))) return true;
    return JAVA_REMOTE_FALLBACK_PATTERNS.some((pattern) => msg.includes(pattern));
  }
  const msg = `${result.output || ""}\n${result.error || ""}`;
  const lower = msg.toLowerCase();
  if (lower.includes("timed out")) return true;
  return JAVA_REMOTE_FALLBACK_PATTERNS.some((pattern) => msg.includes(pattern));
};

const shouldFallbackFromRemote = (result, normalizedLanguage, isTests) => {
  const inProd = String(process.env.NODE_ENV || "").toLowerCase() === "production";
  const javaRemoteInfraFailure =
    normalizedLanguage === "java" &&
    (isTests
      ? shouldFallbackJavaFromRemoteTests(result)
      : shouldFallbackJavaFromRemoteOnce(result));
  // In development, auto-fallback for known Java judge VM/runtime infrastructure failures.
  if (!inProd && javaRemoteInfraFailure) {
    return true;
  }
  if (!REMOTE_FALLBACK_TO_LOCAL) return false;
  const remoteError = String(result?.error || "").toLowerCase();
  // In non-production, allow local fallback when Judge auth is misconfigured.
  if (!inProd && result?.ok === false && remoteError.includes("judge error (401)")) {
    return true;
  }
  // Keep fallback narrow: non-Java should rely on remote judge only.
  if (normalizedLanguage !== "java") return false;
  if (!result) return true;
  if (result.ok === false) return true;
  return isTests
    ? shouldFallbackJavaFromRemoteTests(result)
    : shouldFallbackJavaFromRemoteOnce(result);
};

const validateSource = (source) => {
  if (!source || typeof source !== "string") {
    return { ok: false, error: "Source code is required." };
  }
  if (source.length > MAX_SOURCE_CHARS) {
    return { ok: false, error: "Source code is too large." };
  }
  return { ok: true };
};

const sanitizeTestcases = (testcases) => {
  const list = Array.isArray(testcases) ? testcases : [];
  if (list.length > MAX_TESTCASES) {
    return { ok: false, error: "Too many testcases." };
  }
  let totalInput = 0;
  const sanitized = list.map((test) => {
    const input = String(test?.input || "");
    const output = String(test?.output || "");
    if (input.length > MAX_INPUT_CHARS) {
      throw new Error("Testcase input is too large.");
    }
    totalInput += input.length;
    return { input, output };
  });
  if (totalInput > MAX_TOTAL_INPUT_CHARS) {
    return { ok: false, error: "Total testcase input is too large." };
  }
  return { ok: true, testcases: sanitized };
};

const runCommand = (command, args, options, input) =>
  new Promise((resolve) => {
    const child = spawn(command, args, {
      ...options,
      stdio: "pipe",
      shell: false,
    });

    let stdout = "";
    let stderr = "";
    let finished = false;

    const killTimer = setTimeout(() => {
      if (finished) return;
      finished = true;
      child.kill("SIGKILL");
      resolve({
        code: null,
        stdout,
        stderr: stderr || "Timed out",
        timedOut: true,
      });
    }, TIMEOUT_MS);

    child.on("error", (err) => {
      if (finished) return;
      finished = true;
      clearTimeout(killTimer);
      resolve({
        code: -1,
        stdout,
        stderr: err.message || `Failed to run ${command}`,
        timedOut: false,
        spawnError: true,
      });
    });

    child.stdout.on("data", (chunk) => {
      if (stdout.length < OUTPUT_LIMIT) stdout += chunk.toString();
    });

    child.stderr.on("data", (chunk) => {
      if (stderr.length < OUTPUT_LIMIT) stderr += chunk.toString();
    });

    child.on("close", (code) => {
      if (finished) return;
      finished = true;
      clearTimeout(killTimer);
      resolve({ code, stdout, stderr, timedOut: false });
    });

    if (input) {
      child.stdin.write(input);
    }
    child.stdin.end();
  });

const buildPythonCandidates = () => {
  const raw = String(process.env.RUNNER_PYTHON_CMD || "").trim();
  const envParts = raw.split(/\s+/).filter(Boolean);
  const candidates = [];
  if (envParts.length) {
    candidates.push({ cmd: envParts[0], args: envParts.slice(1) });
  }
  if (process.platform === "win32") {
    candidates.push({ cmd: "py", args: ["-3"] });
    candidates.push({ cmd: "python", args: [] });
  } else {
    candidates.push({ cmd: "python3", args: [] });
    candidates.push({ cmd: "python", args: [] });
  }
  return candidates;
};

const resolvePythonRunConfig = async () => {
  if (pythonRunConfigPromise) return pythonRunConfigPromise;
  pythonRunConfigPromise = (async () => {
    const candidates = buildPythonCandidates();
    for (const candidate of candidates) {
      const probe = await runCommand(
        candidate.cmd,
        [...candidate.args, "--version"],
        { cwd: process.cwd() },
        ""
      );
      if (!probe.timedOut && probe.code === 0) {
        return candidate;
      }
    }
    return null;
  })();
  return pythonRunConfigPromise;
};

const getLanguageConfig = (language, tempDir, pythonRunConfig = null) => {
  const isWin = process.platform === "win32";
  const exeName = isWin ? "main.exe" : "main";

  switch (language) {
    case "python":
      return {
        fileName: "main.py",
        compile: null,
        run: pythonRunConfig
          ? { cmd: pythonRunConfig.cmd, args: [...pythonRunConfig.args, "main.py"] }
          : { cmd: "python", args: ["main.py"] },
      };
    case "java":
      return {
        fileName: "Main.java",
        compile: { cmd: "javac", args: ["Main.java"] },
        run: { cmd: "java", args: ["Main"] },
      };
    case "c":
      return {
        fileName: "main.c",
        compile: {
          cmd: "gcc",
          args: ["main.c", "-O2", "-std=c11", "-o", exeName],
        },
        run: { cmd: path.join(tempDir, exeName), args: [] },
      };
    case "cpp":
      return {
        fileName: "main.cpp",
        compile: {
          cmd: "g++",
          args: ["main.cpp", "-O2", "-std=c++17", "-o", exeName],
        },
        run: { cmd: path.join(tempDir, exeName), args: [] },
      };
    default:
      return null;
  }
};

const hashSource = (source) =>
  crypto.createHash("sha256").update(source, "utf8").digest("hex");

const getJavaCacheDir = async (source) => {
  const hash = hashSource(source);
  const dir = path.join(os.tmpdir(), `skillsprint-java-${hash}`);
  const filePath = path.join(dir, "Main.java");
  const classPath = path.join(dir, "Main.class");

  try {
    await fs.mkdir(dir, { recursive: true });
    const cached = javaCache.get(hash);
    if (!cached) {
      await fs.writeFile(filePath, source, "utf8");
    }
    const exists = await fs
      .access(classPath)
      .then(() => true)
      .catch(() => false);
    if (!exists) {
      await fs.writeFile(filePath, source, "utf8");
      const compileResult = await runCommand(
        "javac",
        ["Main.java"],
        { cwd: dir },
        ""
      );
      if (compileResult.code !== 0) {
        return { ok: false, dir, error: compileResult.stderr || "Compile failed." };
      }
    }
    javaCache.set(hash, { dir, lastUsed: Date.now() });
    return { ok: true, dir };
  } catch (err) {
    return { ok: false, dir, error: err.message || "Java cache error." };
  }
};

const cleanupJavaCache = async () => {
  const now = Date.now();
  for (const [hash, entry] of javaCache.entries()) {
    if (now - entry.lastUsed > JAVA_CACHE_TTL_MS) {
      try {
        await fs.rm(entry.dir, { recursive: true, force: true });
      } catch {
        // Ignore cleanup errors.
      }
      javaCache.delete(hash);
    }
  }
};

export const runCodeWithTests = async ({ language, source, testcases, problemSlug }) => {
  const modeInfo = getRunnerModeInfo();
  if (!modeInfo.valid) {
    return { ok: false, error: modeInfo.error };
  }
  const mode = modeInfo.mode;
  if (mode === "disabled") {
    return { ok: false, error: "Code runner is disabled." };
  }

  if (!language || !source || !Array.isArray(testcases)) {
    return {
      ok: false,
      error: "language, source, and testcases are required.",
    };
  }
  const sourceCheck = validateSource(source);
  if (!sourceCheck.ok) return sourceCheck;
  const testCheck = sanitizeTestcases(testcases);
  if (!testCheck.ok) return testCheck;
  const decodedSource = decodeHtml(source);
  const wrapped = wrapSourceForJudge({
    language,
    source: decodedSource,
    problemSlug,
  });
  if (!wrapped.ok) return { ok: false, error: wrapped.error || "Failed to wrap source." };
  const finalSource = wrapped.source;
  const normalizedLanguage = normalizeLanguage(language);
  let pythonRunConfig = null;
  if (mode === "remote") {
    const remoteResult = await runRemoteWithTests({
      language,
      source: finalSource,
      testcases: testCheck.testcases || [],
    });
    if (!shouldFallbackFromRemote(remoteResult, normalizedLanguage, true)) {
      return remoteResult;
    }
  }
  if (normalizedLanguage === "python") {
    pythonRunConfig = await resolvePythonRunConfig();
    if (!pythonRunConfig) {
      return {
        ok: false,
        error:
          "Python runtime not found. Install Python 3 or set RUNNER_PYTHON_CMD (for example: py -3).",
      };
    }
  }
  if (!ALLOWED_LANGUAGES.has(normalizedLanguage)) {
    return { ok: false, error: "Unsupported language." };
  }

  const sanitizedTests = testCheck.testcases || [];
  let tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "skillsprint-"));
  let cleanupDir = true;
  let config = getLanguageConfig(normalizedLanguage, tempDir, pythonRunConfig);

  if (!config) {
    await fs.rm(tempDir, { recursive: true, force: true });
    return { ok: false, error: "Unsupported language." };
  }

  try {
    if (normalizedLanguage === "java") {
      const cache = await getJavaCacheDir(finalSource);
      if (!cache.ok) {
        return { ok: false, phase: "compile", error: cache.error };
      }
      tempDir = cache.dir;
      cleanupDir = false;
      config = getLanguageConfig(normalizedLanguage, tempDir, pythonRunConfig);
    } else {
      await fs.writeFile(path.join(tempDir, config.fileName), finalSource, "utf8");
    }

    if (config.compile) {
      const compileResult = await runCommand(
        config.compile.cmd,
        config.compile.args,
        { cwd: tempDir },
        ""
      );
      if (compileResult.code !== 0) {
        return {
          ok: false,
          phase: "compile",
          error: compileResult.stderr || compileResult.stdout || "Compile failed.",
        };
      }
    }

    const results = [];
    for (const test of sanitizedTests) {
      const runResult = await runCommand(
        config.run.cmd,
        config.run.args,
        { cwd: tempDir },
        test.input || ""
      );

      const output = normalize(runResult.stdout || "");
      const expected = normalize(test.output || "");
      const passed =
        !runResult.timedOut && runResult.code === 0 && output === expected;

      results.push({
        input: test.input || "",
        expected: test.output || "",
        output,
        passed,
        error: runResult.code !== 0 ? runResult.stderr : "",
      });
    }

    return { ok: true, results };
  } catch (err) {
    return { ok: false, error: err.message || "Runner error." };
  } finally {
    if (cleanupDir) {
      await fs.rm(tempDir, { recursive: true, force: true });
    } else {
      await cleanupJavaCache();
    }
  }
};

export const runCodeOnce = async ({ language, source, input, problemSlug }) => {
  const modeInfo = getRunnerModeInfo();
  if (!modeInfo.valid) {
    return { ok: false, error: modeInfo.error };
  }
  const mode = modeInfo.mode;
  if (mode === "disabled") {
    return { ok: false, error: "Code runner is disabled." };
  }

  if (!language || !source) {
    return { ok: false, error: "language and source are required." };
  }
  const sourceCheck = validateSource(source);
  if (!sourceCheck.ok) return sourceCheck;
  const inputText = String(input || "");
  if (inputText.length > MAX_SINGLE_INPUT_CHARS) {
    return { ok: false, error: "Input is too large." };
  }
  const decodedSource = decodeHtml(source);
  const wrapped = wrapSourceForJudge({
    language,
    source: decodedSource,
    problemSlug,
  });
  if (!wrapped.ok) return { ok: false, error: wrapped.error || "Failed to wrap source." };
  const finalSource = wrapped.source;
  const normalizedLanguage = normalizeLanguage(language);
  let pythonRunConfig = null;
  if (mode === "remote") {
    const remoteResult = await runRemoteOnce({
      language,
      source: finalSource,
      input: inputText,
    });
    if (!shouldFallbackFromRemote(remoteResult, normalizedLanguage, false)) {
      return remoteResult;
    }
  }
  if (normalizedLanguage === "python") {
    pythonRunConfig = await resolvePythonRunConfig();
    if (!pythonRunConfig) {
      return {
        ok: false,
        error:
          "Python runtime not found. Install Python 3 or set RUNNER_PYTHON_CMD (for example: py -3).",
      };
    }
  }
  if (!ALLOWED_LANGUAGES.has(normalizedLanguage)) {
    return { ok: false, error: "Unsupported language." };
  }

  let tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "skillsprint-"));
  let cleanupDir = true;
  let config = getLanguageConfig(normalizedLanguage, tempDir, pythonRunConfig);

  if (!config) {
    await fs.rm(tempDir, { recursive: true, force: true });
    return { ok: false, error: "Unsupported language." };
  }

  try {
    if (normalizedLanguage === "java") {
      const cache = await getJavaCacheDir(finalSource);
      if (!cache.ok) {
        return { ok: false, phase: "compile", error: cache.error };
      }
      tempDir = cache.dir;
      cleanupDir = false;
      config = getLanguageConfig(normalizedLanguage, tempDir, pythonRunConfig);
    } else {
      await fs.writeFile(path.join(tempDir, config.fileName), finalSource, "utf8");
    }

    if (config.compile) {
      const compileResult = await runCommand(
        config.compile.cmd,
        config.compile.args,
        { cwd: tempDir },
        ""
      );
      if (compileResult.code !== 0) {
        return {
          ok: false,
          phase: "compile",
          error: compileResult.stderr || compileResult.stdout || "Compile failed.",
        };
      }
    }

    const runResult = await runCommand(
      config.run.cmd,
      config.run.args,
      { cwd: tempDir },
      inputText
    );

    return {
      ok: true,
      output: runResult.stdout || "",
      error: runResult.code !== 0 ? runResult.stderr : "",
      timedOut: runResult.timedOut,
    };
  } catch (err) {
    return { ok: false, error: err.message || "Runner error." };
  } finally {
    if (cleanupDir) {
      await fs.rm(tempDir, { recursive: true, force: true });
    } else {
      await cleanupJavaCache();
    }
  }
};
