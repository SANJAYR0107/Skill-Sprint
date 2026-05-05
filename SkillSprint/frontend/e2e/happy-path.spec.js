import { test, expect, request as apiRequest } from "@playwright/test";
import { applyDefaultE2EEnv, loadEnvTest } from "./loadEnvTest";

loadEnvTest();
applyDefaultE2EEnv();
const email = process.env.E2E_EMAIL;
const password = process.env.E2E_PASSWORD;
const backendUrl = process.env.E2E_BACKEND_URL || "http://localhost:5000";

test.describe("happy path", () => {
  test.skip(!email || !password, "Set E2E_EMAIL and E2E_PASSWORD to run");

  test("login -> submit -> course completion", async ({ page }) => {
    await page.goto("/login");
    await page.getByPlaceholder("Email").fill(email);
    await page.getByPlaceholder("Password").fill(password);
    await page.getByRole("button", { name: /login/i }).click();

    await expect(page).toHaveURL(/dashboard/);

    const { token, user } = await page.evaluate(() => ({
      token: localStorage.getItem("token"),
      user: JSON.parse(localStorage.getItem("user") || "null"),
    }));
    expect(token).toBeTruthy();
    expect(user?.id).toBeTruthy();

    const api = await apiRequest.newContext({
      baseURL: backendUrl,
      extraHTTPHeaders: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    const submitAndJudge = async ({ problemSlug, problemTitle, source }) => {
      const submissionRes = await api.post("/api/submissions", {
        data: {
          userId: user.id,
          problemSlug,
          problemTitle,
          language: "python",
          type: "submit",
          source,
          skill: "DSA",
          difficulty: "Easy",
        },
      });
      expect(submissionRes.ok()).toBeTruthy();
      const submission = await submissionRes.json();

      const judgeRes = await api.post(`/api/submissions/${submission.submission._id}/judge`, {
        data: {
          elapsedSeconds: 30,
        },
      });
      expect(judgeRes.ok()).toBeTruthy();

      const judged = await judgeRes.json();
      expect(judged.ok).toBeTruthy();
      expect(judged.submission?.status).toBe("passed");
    };

    await submitAndJudge({
      problemSlug: "two-sum",
      problemTitle: "Two Sum",
      source:
        "class Solution:\n    def twoSum(self, nums, target):\n        m = {}\n        for i, n in enumerate(nums):\n            need = target - n\n            if need in m:\n                return [m[need], i]\n            m[n] = i\n        return []",
    });

    await submitAndJudge({
      problemSlug: "contains-duplicate",
      problemTitle: "Contains Duplicate",
      source:
        "class Solution:\n    def containsDuplicate(self, nums):\n        return len(nums) != len(set(nums))",
    });

    await page.goto("/submissions");
    await expect(page.getByRole("link", { name: "Two Sum" }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Contains Duplicate" }).first()).toBeVisible();

    await page.goto("/courses/dsa-foundations");
    const lessonCard = page.locator(".lesson-card").first();
    await expect(lessonCard).toContainText("Arrays + Hashing");
    await expect(lessonCard).toContainText("Completed");
  });

  test("protected routes require login", async ({ page }) => {
    await page.context().clearCookies();
    await page.addInitScript(() => {
      localStorage.clear();
    });

    await page.goto("/courses");
    await expect(page).toHaveURL(/login/);
  });
});
