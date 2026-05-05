import { defineConfig } from "@playwright/test";

const frontendUrl = process.env.E2E_FRONTEND_URL || "http://localhost:5173";
const backendUrl = process.env.E2E_BACKEND_URL || "http://localhost:5000";

export default defineConfig({
  testDir: "./e2e",
  timeout: 60000,
  fullyParallel: false,
  workers: 1,
  use: {
    baseURL: frontendUrl,
    headless: true,
    viewport: { width: 1280, height: 720 },
  },
  webServer: [
    {
      command: "npm --prefix ../backend run start:e2e",
      url: backendUrl,
      reuseExistingServer: true,
      timeout: 120000,
    },
    {
      command: "npm run dev -- --host 127.0.0.1 --port 5173",
      url: frontendUrl,
      reuseExistingServer: true,
      timeout: 120000,
    },
  ],
});
