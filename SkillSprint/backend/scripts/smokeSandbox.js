const BASE_URL = (process.env.BACKEND_URL || "http://127.0.0.1:5000").replace(/\/+$/, "");
const REQUEST_TIMEOUT_MS = Number(process.env.SANDBOX_SMOKE_TIMEOUT_MS || 20000);
const MAX_RETRIES = Number(process.env.SANDBOX_SMOKE_RETRIES || 3);
const RETRY_DELAY_MS = Number(process.env.SANDBOX_SMOKE_RETRY_DELAY_MS || 2500);
const INTER_TEST_DELAY_MS = Number(process.env.SANDBOX_SMOKE_INTER_TEST_DELAY_MS || 1200);

const tests = [
  {
    name: "python run-once",
    path: "/api/mock-tests/run-once",
    body: { language: "python", source: "print(42)", input: "" },
    validate: (json) => json?.ok === true && String(json?.output || "").includes("42"),
  },
  {
    name: "java run-once",
    path: "/api/mock-tests/run-once",
    body: {
      language: "java",
      source: "public class Main { public static void main(String[] args){ System.out.println(42); } }",
      input: "",
    },
    validate: (json) => json?.ok === true && String(json?.output || "").includes("42"),
  },
  {
    name: "c run-once",
    path: "/api/mock-tests/run-once",
    body: {
      language: "c",
      source: "#include <stdio.h>\nint main(){printf(\"42\\n\");return 0;}",
      input: "",
    },
    validate: (json) => json?.ok === true && String(json?.output || "").includes("42"),
  },
  {
    name: "cpp run-once",
    path: "/api/mock-tests/run-once",
    body: {
      language: "cpp",
      source: "#include <iostream>\nint main(){std::cout<<42<<std::endl;return 0;}",
      input: "",
    },
    validate: (json) => json?.ok === true && String(json?.output || "").includes("42"),
  },
  {
    name: "python run",
    path: "/api/mock-tests/run",
    body: {
      language: "python",
      source: "print(input())",
      testcases: [{ input: "42", output: "42" }],
    },
    validate: (json) => json?.ok === true && json?.results?.[0]?.passed === true,
  },
  {
    name: "java run",
    path: "/api/mock-tests/run",
    body: {
      language: "java",
      source:
        "import java.io.*; public class Main { public static void main(String[] args) throws Exception { BufferedReader br=new BufferedReader(new InputStreamReader(System.in)); String s=br.readLine(); System.out.println(s==null?\"\":s); } }",
      testcases: [{ input: "42", output: "42" }],
    },
    validate: (json) => json?.ok === true && json?.results?.[0]?.passed === true,
  },
  {
    name: "c run",
    path: "/api/mock-tests/run",
    body: {
      language: "c",
      source:
        "#include <stdio.h>\nint main(){char s[256]; if(fgets(s, sizeof(s), stdin)) printf(\"%s\", s); return 0;}",
      testcases: [{ input: "42\n", output: "42" }],
    },
    validate: (json) => json?.ok === true && json?.results?.[0]?.passed === true,
  },
  {
    name: "cpp run",
    path: "/api/mock-tests/run",
    body: {
      language: "cpp",
      source:
        "#include <iostream>\n#include <string>\nusing namespace std; int main(){ string s; getline(cin,s); cout<<s<<endl; return 0;}",
      testcases: [{ input: "42", output: "42" }],
    },
    validate: (json) => json?.ok === true && json?.results?.[0]?.passed === true,
  },
];

const postJson = async (path, body) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const raw = await res.text();
    let json = null;
    try {
      json = raw ? JSON.parse(raw) : null;
    } catch {
      json = null;
    }
    return { ok: res.ok, status: res.status, raw, json };
  } finally {
    clearTimeout(timer);
  }
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const isTransientFailure = (result) => {
  if (!result) return true;
  if (result.status === 429 || result.status === 503) return true;
  const error = String(result?.json?.error || "");
  if (error.includes("Judge error (429)") || error.includes("Judge error (503)")) return true;
  if (error.toLowerCase().includes("timed out waiting for results")) return true;
  return false;
};

const run = async () => {
  console.log(`Sandbox smoke target: ${BASE_URL}`);
  let failures = 0;

  for (const test of tests) {
    let success = false;
    let lastResult = null;
    let lastError = null;

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt += 1) {
      try {
        const result = await postJson(test.path, test.body);
        lastResult = result;
        const passed = result.ok && test.validate(result.json);
        if (passed) {
          console.log(`PASS ${test.name}${attempt > 1 ? ` (attempt ${attempt})` : ""}`);
          success = true;
          break;
        }

        if (attempt < MAX_RETRIES && isTransientFailure(result)) {
          await sleep(RETRY_DELAY_MS);
          continue;
        }
        break;
      } catch (error) {
        lastError = error;
        if (attempt < MAX_RETRIES) {
          await sleep(RETRY_DELAY_MS);
          continue;
        }
      }
    }

    if (!success) {
      failures += 1;
      if (lastResult) {
        console.log(`FAIL ${test.name} status=${lastResult.status}`);
        console.log(`BODY ${lastResult.raw}`);
      } else {
        console.log(`FAIL ${test.name} exception=${lastError?.message || String(lastError)}`);
      }
    }

    await sleep(INTER_TEST_DELAY_MS);
  }

  if (failures > 0) {
    console.log(`Sandbox smoke failed: ${failures} check(s) failed.`);
    process.exit(1);
  }

  console.log("Sandbox smoke passed: all language checks succeeded.");
};

run();
