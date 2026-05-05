import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import User from "../src/models/User.js";

const resolveEnvFile = () => {
  const explicit = String(process.env.E2E_ENV_FILE || "").trim();
  if (explicit) {
    return path.isAbsolute(explicit) ? explicit : path.resolve(process.cwd(), explicit);
  }
  const candidates = [
    path.resolve(process.cwd(), ".env.test"),
    path.resolve(process.cwd(), ".env"),
    path.resolve(process.cwd(), "..", "frontend", ".env.test"),
  ];
  return candidates.find((filePath) => fs.existsSync(filePath)) || "";
};

const envFile = resolveEnvFile();
if (envFile) {
  dotenv.config({ path: envFile });
} else {
  dotenv.config();
}

const defaultEmail = "e2e_test@skillsprint.dev";
const defaultPassword = "Test123!";
const email = String(process.env.E2E_EMAIL || defaultEmail).trim().toLowerCase();
const password = String(process.env.E2E_PASSWORD || defaultPassword).trim();
const mongoUri = String(process.env.MONGO_URI || "").trim();

if (!process.env.E2E_EMAIL || !process.env.E2E_PASSWORD) {
  console.warn(
    "E2E_EMAIL/E2E_PASSWORD not found. Using defaults for local deterministic E2E user."
  );
}

if (!mongoUri) {
  console.error("Missing MONGO_URI for seeding E2E test user.");
  process.exit(1);
}

const main = async () => {
  try {
    await mongoose.connect(mongoUri);
    const hashedPassword = await bcrypt.hash(password, 10);
    const now = new Date();

    await User.findOneAndUpdate(
      { email },
      {
        name: "E2E Test User",
        email,
        password: hashedPassword,
        role: "user",
        premium: false,
        refreshToken: "",
        refreshTokenExpires: null,
        refreshTokens: [],
        updatedAt: now,
      },
      {
        upsert: true,
        setDefaultsOnInsert: true,
      }
    );

    console.log(`E2E user ready: ${email}`);
  } catch (error) {
    console.error("Failed to seed E2E user:", error.message || error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect().catch(() => {});
  }
};

await main();
