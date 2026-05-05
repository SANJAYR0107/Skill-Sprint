import fs from "fs";
import path from "path";

const parseLine = (line) => {
  const cleaned = line.trim();
  if (!cleaned || cleaned.startsWith("#")) return null;
  const idx = cleaned.indexOf("=");
  if (idx <= 0) return null;
  const key = cleaned.slice(0, idx).trim();
  let value = cleaned.slice(idx + 1).trim();
  if (
    (value.startsWith("\"") && value.endsWith("\"")) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1);
  }
  return { key, value };
};

export const loadEnvTest = () => {
  const envPath = path.resolve(process.cwd(), ".env.test");
  if (!fs.existsSync(envPath)) return;

  const raw = fs.readFileSync(envPath, "utf8");
  raw.split(/\r?\n/).forEach((line) => {
    const parsed = parseLine(line);
    if (!parsed) return;
    if (typeof process.env[parsed.key] === "undefined") {
      process.env[parsed.key] = parsed.value;
    }
  });
};

export const applyDefaultE2EEnv = () => {
  if (!process.env.E2E_EMAIL) {
    process.env.E2E_EMAIL = "e2e_test@skillsprint.dev";
  }
  if (!process.env.E2E_PASSWORD) {
    process.env.E2E_PASSWORD = "Test123!";
  }
  if (!process.env.E2E_BACKEND_URL) {
    process.env.E2E_BACKEND_URL = "http://localhost:5000";
  }
  if (!process.env.E2E_FRONTEND_URL) {
    process.env.E2E_FRONTEND_URL = "http://localhost:5173";
  }
};
