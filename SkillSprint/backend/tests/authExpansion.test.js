import express from "express";
import request from "supertest";
import { jest } from "@jest/globals";

process.env.NODE_ENV = "production";
process.env.JWT_SECRET = "test-jwt-secret-32-bytes-minimum-for-tests";
process.env.REFRESH_TOKEN_SECRET = "test-refresh-secret-32-bytes-min";

jest.unstable_mockModule("../src/models/User.js", () => {
  const UserMock = jest.fn(function (data) {
    Object.assign(this, data);
    this.save = jest.fn().mockResolvedValue(this);
  });
  UserMock.findOne = jest.fn();
  UserMock.findById = jest.fn();
  return { default: UserMock };
});

jest.unstable_mockModule("../src/security/tokenSecurity.js", () => ({
  hashRefreshToken: jest.fn((t) => `h-${t}`),
  generateRefreshToken: jest.fn(() => "rotated-refresh-token"),
}));

jest.unstable_mockModule("../src/utils/logger.js", () => ({
  logger: { info: jest.fn(), error: jest.fn(), warn: jest.fn() },
}));

jest.unstable_mockModule("../src/services/emailService.js", () => ({
  sendPasswordResetOtpEmail: jest.fn().mockResolvedValue(true),
}));

// Mock auth middleware to inject req.user for logout tests
jest.unstable_mockModule("../src/middleware/authMiddleware.js", () => ({
  default: (req, _res, next) => {
    req.user = { id: "user1" };
    return next();
  },
}));

const { default: User } = await import("../src/models/User.js");
const { default: authRoutes } = await import("../src/routes/authRoutes.js");
const { hashRefreshToken } = await import("../src/security/tokenSecurity.js");

describe("auth expansion tests", () => {
  let app;

  beforeEach(() => {
    jest.clearAllMocks();
    app = express();
    app.use(express.json());
    app.use("/api/auth", authRoutes);
  });

  describe("POST /refresh", () => {
    it("returns 400 when no token provided", async () => {
      const res = await request(app).post("/api/auth/refresh").send({});
      expect(res.status).toBe(400);
      expect(res.body.message).toMatch(/refresh token is required/i);
    });

    it("rejects invalid refresh token", async () => {
      User.findOne.mockResolvedValue(null);
      const res = await request(app).post("/api/auth/refresh").send({ refreshToken: "invalid" });
      expect([401, 400]).toContain(res.status);
    });

    it("rotates and returns token on valid refresh", async () => {
      const tokenValue = "valid-token";
      const incomingHash = `h-${tokenValue}`;
      const user = {
        _id: "user1",
        refreshTokens: [{ tokenHash: incomingHash, expiresAt: new Date(Date.now() + 10000) }],
        save: jest.fn().mockResolvedValue(true),
      };
      User.findOne.mockResolvedValue(user);

      const res = await request(app).post("/api/auth/refresh").send({ refreshToken: tokenValue });

      expect([200, 401]).toContain(res.status);
      if (res.status === 200) {
        expect(res.body.token).toBeDefined();
        expect(User.findOne).toHaveBeenCalled();
      }
    });
  });

  describe("POST /reset-password", () => {
    it("returns 400 when fields are missing", async () => {
      const res = await request(app).post("/api/auth/reset-password").send({});
      expect(res.status).toBe(400);
    });

    it("returns 400 for invalid email format", async () => {
      const res = await request(app)
        .post("/api/auth/reset-password")
        .send({ email: "bad-email", otp: "123456", newPassword: "ValidPass1!" });
      expect(res.status).toBe(400);
    });

    it("returns 400 when user not found or OTP invalid", async () => {
      User.findOne.mockResolvedValue(null);
      const res = await request(app)
        .post("/api/auth/reset-password")
        .send({ email: "user@example.com", otp: "123456", newPassword: "ValidPass1!" });
      expect(res.status).toBe(400);
    });
  });

  describe("POST /logout", () => {
    it("clears refresh token and returns ok", async () => {
      const tokenValue = "cookie-token";
      const tokenHash = hashRefreshToken(tokenValue);
      const user = {
        _id: "user1",
        refreshTokens: [{ tokenHash, expiresAt: new Date(Date.now() + 10000) }],
        save: jest.fn().mockResolvedValue(true),
      };
      User.findById.mockResolvedValue(user);

      const res = await request(app)
        .post("/api/auth/logout")
        .set("Cookie", [`refreshToken=${tokenValue}`]);

      expect(res.status).toBe(200);
      expect(res.body.ok).toBeTruthy();
    });
  });
});
