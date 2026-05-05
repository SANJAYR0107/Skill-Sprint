import express from "express";
import bcrypt from "bcryptjs";
import request from "supertest";
import { jest } from "@jest/globals";

const sendPasswordResetOtpEmail = jest.fn(async () => {});

jest.unstable_mockModule("../src/models/User.js", () => ({
  default: {
    findOne: jest.fn(),
  },
}));
jest.unstable_mockModule("../src/services/emailService.js", () => ({
  sendPasswordResetOtpEmail,
}));

const { default: User } = await import("../src/models/User.js");
const { default: authRoutes } = await import("../src/routes/authRoutes.js");

describe("forgot/reset password OTP flow", () => {
  beforeAll(() => {
    process.env.JWT_SECRET = "test-secret";
    process.env.REFRESH_TOKEN_SECRET = "test-refresh-token-secret-which-is-very-long";
    process.env.NODE_ENV = "test";
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const buildApp = () => {
    const app = express();
    app.use(express.json());
    app.use("/api/auth", authRoutes);
    return app;
  };

  it("returns success message when email OTP is delivered", async () => {
    const user = {
      email: "user@example.com",
      otp: "",
      otpExpiry: null,
      refreshTokens: [{ tokenHash: "x", expiresAt: new Date(Date.now() + 1000) }],
      refreshToken: "legacy",
      refreshTokenExpires: new Date(Date.now() + 1000),
      save: jest.fn(async function save() {
        return this;
      }),
    };

    User.findOne
      .mockResolvedValueOnce(user) // forgot-password
      .mockResolvedValueOnce(user); // reset-password

    const app = buildApp();
    const sendRes = await request(app).post("/api/auth/forgot-password").send({
      email: "user@example.com",
    });

    expect(sendRes.statusCode).toBe(200);
    expect(sendRes.body.otp).toBeUndefined();
    expect(sendRes.body.message).toBe("OTP sent to your email");
    expect(user.otp).toBeTruthy();
    expect(user.otpExpiry).toBeTruthy();
    expect(sendPasswordResetOtpEmail).toHaveBeenCalledTimes(1);
    const calledOtp = String(sendPasswordResetOtpEmail.mock.calls[0][0].otp || "");
    expect(calledOtp).toMatch(/^\d{6}$/);

    const resetRes = await request(app).post("/api/auth/reset-password").send({
      email: "user@example.com",
      otp: calledOtp,
      newPassword: "N3wSecure!Pass",
    });

    expect(resetRes.statusCode).toBe(200);
    expect(resetRes.body.message).toMatch(/Password reset successful/i);
    expect(user.otp).toBe("");
    expect(user.otpExpiry).toBeNull();
    expect(user.refreshTokens).toEqual([]);
    expect(user.refreshToken).toBe("");
    expect(user.refreshTokenExpires).toBeNull();
    expect(await bcrypt.compare("N3wSecure!Pass", user.password)).toBe(true);
  });

  it("falls back to dev-log mode when email send fails in non-production", async () => {
    process.env.NODE_ENV = "development";
    const user = {
      email: "user@example.com",
      otp: "",
      otpExpiry: null,
      save: jest.fn(async function save() {
        return this;
      }),
    };
    User.findOne.mockResolvedValueOnce(user);
    sendPasswordResetOtpEmail.mockRejectedValueOnce(new Error("smtp auth failed"));

    const app = buildApp();
    const sendRes = await request(app).post("/api/auth/forgot-password").send({
      email: "user@example.com",
    });

    expect(sendRes.statusCode).toBe(200);
    expect(sendRes.body.message).toBe("OTP sent (dev log mode)");
    expect(sendRes.body.note).toBe("Check backend terminal for OTP");
    expect(sendRes.body.otp).toBeUndefined();
    expect(user.otp).toBeTruthy();
    expect(user.otpExpiry).toBeTruthy();
  });

  it("rejects reset when OTP is invalid", async () => {
    const user = {
      email: "user@example.com",
      otp: "some-other-hash",
      otpExpiry: new Date(Date.now() + 60_000),
      save: jest.fn(async function save() {
        return this;
      }),
    };
    User.findOne.mockResolvedValueOnce(user);

    const app = buildApp();
    const res = await request(app).post("/api/auth/reset-password").send({
      email: "user@example.com",
      otp: "000000",
      newPassword: "N3wSecure!Pass",
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/Invalid or expired OTP/i);
  });
});
