import express from "express";
import jwt from "jsonwebtoken";
import request from "supertest";
import { jest } from "@jest/globals";

jest.unstable_mockModule("../src/models/User.js", () => ({
  default: {
    findById: jest.fn(),
    find: jest.fn(),
    deleteOne: jest.fn(),
  },
}));
jest.unstable_mockModule("../src/models/Submission.js", () => ({
  default: {
    find: jest.fn(),
    deleteMany: jest.fn(),
  },
}));
jest.unstable_mockModule("../src/models/AuditLog.js", () => ({
  default: {
    find: jest.fn(),
    create: jest.fn(),
    deleteMany: jest.fn(),
  },
}));
jest.unstable_mockModule("../src/models/Comment.js", () => ({
  default: { find: jest.fn(), deleteMany: jest.fn() },
}));
jest.unstable_mockModule("../src/models/AnalyticsEvent.js", () => ({
  default: { find: jest.fn(), deleteMany: jest.fn() },
}));
jest.unstable_mockModule("../src/models/Note.js", () => ({
  default: { find: jest.fn(), deleteMany: jest.fn() },
}));
jest.unstable_mockModule("../src/models/SupportRequest.js", () => ({
  default: { find: jest.fn(), deleteMany: jest.fn() },
}));
jest.unstable_mockModule("../src/services/runnerHealth.js", () => ({
  getRunnerHealth: jest.fn(async () => ({ ok: true })),
}));
jest.unstable_mockModule("../src/services/judgeQueue.js", () => ({
  getJudgeQueueStats: jest.fn(async () => ({ pending: 0 })),
}));

const { default: User } = await import("../src/models/User.js");
const { default: adminRoutes } = await import("../src/routes/adminRoutes.js");
const { default: userRoutes } = await import("../src/routes/userRoutes.js");

describe("authorization negative guards", () => {
  beforeAll(() => {
    process.env.JWT_SECRET = "test-secret";
    process.env.MFA_SECRET_ENCRYPTION_KEY =
      "test-mfa-secret-encryption-key-that-is-very-strong-123";
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const buildApp = () => {
    const app = express();
    app.use(express.json());
    app.use("/api/admin", adminRoutes);
    app.use("/api/users", userRoutes);
    return app;
  };

  const authHeader = (payload) => {
    const token = jwt.sign(payload, process.env.JWT_SECRET);
    return { Authorization: `Bearer ${token}` };
  };

  it("denies non-admin access to admin-only routes", async () => {
    const app = buildApp();
    const res = await request(app)
      .get("/api/admin/runner-health")
      .set(authHeader({ id: "u1", role: "user" }));

    expect(res.statusCode).toBe(403);
  });

  it("denies admin route access when MFA is not enabled", async () => {
    User.findById.mockReturnValue({
      select: jest.fn().mockReturnValue({
        lean: jest.fn().mockResolvedValue({
          _id: "a1",
          role: "admin",
          mfaEnabled: false,
          mfaSecret: "",
        }),
      }),
    });

    const app = buildApp();
    const res = await request(app)
      .get("/api/admin/runner-health")
      .set(authHeader({ id: "a1", role: "admin" }));

    expect(res.statusCode).toBe(403);
    expect(res.body.error).toMatch(/MFA must be enabled/i);
  });

  it("denies cross-user modification attempt from non-admin", async () => {
    const app = buildApp();
    const res = await request(app)
      .post("/api/admin/users/507f1f77bcf86cd799439011/reset-progress")
      .set(authHeader({ id: "u2", role: "user" }))
      .send({});

    expect(res.statusCode).toBe(403);
  });

  it("denies account deletion without password confirmation", async () => {
    const app = buildApp();
    const res = await request(app)
      .delete("/api/users/delete-account")
      .set(authHeader({ id: "u3", role: "user" }))
      .send({});

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toMatch(/Password is required/i);
  });
});
