import { test, expect, request as apiRequest } from "@playwright/test";
import { applyDefaultE2EEnv, loadEnvTest } from "./loadEnvTest";

loadEnvTest();
applyDefaultE2EEnv();

const email = process.env.E2E_EMAIL;
const password = process.env.E2E_PASSWORD;
const backendUrl = process.env.E2E_BACKEND_URL || "http://localhost:5000";

const loginAndGetAuth = async (page) => {
  await page.goto("/login");
  await page.getByPlaceholder("Email").fill(email);
  await page.getByPlaceholder("Password").fill(password);
  await page.getByRole("button", { name: /login/i }).click();
  await expect(page).toHaveURL(/dashboard/);

  return page.evaluate(() => ({
    token: localStorage.getItem("token"),
    user: JSON.parse(localStorage.getItem("user") || "null"),
  }));
};

test.describe("ui options and buttons", () => {
  test.skip(!email || !password, "Set E2E_EMAIL and E2E_PASSWORD to run");

  test("dashboard weekly toggle + mock interview controls", async ({ page }) => {
    await loginAndGetAuth(page);

    const weekSelect = page.locator(".weekly-panel-head select");
    await expect(weekSelect).toBeVisible();
    await weekSelect.selectOption("last");
    await expect(weekSelect).toHaveValue("last");
    await weekSelect.selectOption("current");
    await expect(weekSelect).toHaveValue("current");

    await page.goto("/mock-interview");
    const timebox = page.getByRole("combobox");
    await expect(timebox).toBeVisible();
    await expect(timebox.locator("option")).toHaveCount(1);
    await expect(timebox.locator("option").first()).toHaveText("60 min");

    await page.getByRole("button", { name: /start session/i }).click();
    await expect(page.getByRole("button", { name: /finish session/i })).toBeVisible();
    await expect(page.getByText("1:00:00")).toBeVisible();
  });

  test("aptitude view all attempts expands list", async ({ page }) => {
    const { token, user } = await loginAndGetAuth(page);
    expect(token).toBeTruthy();
    expect(user?.id).toBeTruthy();

    const api = await apiRequest.newContext({
      baseURL: backendUrl,
      extraHTTPHeaders: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    const now = Date.now();
    for (let i = 0; i < 4; i += 1) {
      const attemptNumber = Number(now.toString().slice(-6)) + i;
      const res = await api.post("/api/aptitude/attempt", {
        data: {
          attemptNumber,
          totalQuestions: 50,
          correctCount: 0,
          wrongCount: 50,
          scorePercent: 0,
          mode: i % 2 === 0 ? "fresh" : "adaptive-mixed",
          difficultyProfile: i % 2 === 0 ? "Default" : "Balanced",
          topicBreakdown: [],
          difficultyBreakdown: [],
        },
      });
      expect(res.ok()).toBeTruthy();
    }

    await page.goto("/aptitude");
    await expect(page.getByRole("heading", { name: "Attempt History" })).toBeVisible();

    const rows = page.locator(".history-row");
    await expect(rows).toHaveCount(3);

    await page.getByRole("button", { name: "View All Attempts" }).click();
    await expect(page.getByRole("button", { name: "Show Fewer" })).toBeVisible();
    const expandedCount = await rows.count();
    expect(expandedCount).toBeGreaterThan(3);
  });
});
