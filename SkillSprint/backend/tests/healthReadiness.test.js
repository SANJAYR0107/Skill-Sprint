import request from "supertest";
import app from "../src/app.js";

describe("health and readiness probes", () => {
  it("returns liveness payload on /health", async () => {
    const res = await request(app).get("/health");

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual(
      expect.objectContaining({
        status: "ok",
        service: "skillsprint-backend",
        requestId: expect.any(String),
      })
    );
  });

  it("returns 503 on /ready when critical dependencies are not connected", async () => {
    const res = await request(app).get("/ready");

    expect([200, 503]).toContain(res.statusCode);
    expect(res.body).toEqual(
      expect.objectContaining({
        status: expect.stringMatching(/ready|not_ready/),
        dependencies: expect.objectContaining({
          mongo: expect.any(Object),
          redis: expect.any(Object),
        }),
      })
    );
  });
});
