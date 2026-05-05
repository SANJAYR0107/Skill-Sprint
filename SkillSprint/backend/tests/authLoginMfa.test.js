import express from "express";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import speakeasy from "speakeasy";
import request from "supertest";
import { jest } from "@jest/globals";
import { createTotpProvisioning, decryptMfaSecret } from "../src/security/mfaSecurity.js";

const UserMock = jest.fn();
UserMock.findOne = jest.fn();

jest.unstable_mockModule("../src/models/User.js", () => ({
  default: UserMock,
}));

const { default: User } = await import("../src/models/User.js");
const { default: authRoutes } = await import("../src/routes/authRoutes.js");

describe("auth login MFA and registration", () => {
  beforeAll(() => {
    process.env.JWT_SECRET = "test-secret";
    process.env.REFRESH_TOKEN_SECRET = "test-refresh-token-secret-which-is-very-long";
    process.env.MFA_SECRET_ENCRYPTION_KEY =
      "test-mfa-secret-encryption-key-that-is-very-strong-123";
  });

  beforeEach(() => {
    User.mockReset();
    User.findOne.mockReset();
  });

  const buildApp = () => {
    const app = express();
    app.use(express.json());
    app.use(cookieParser());
    app.use("/api/auth", authRoutes);
    return app;
  };

  it("does not issue tokens before MFA verification for admin with MFA enabled", async () => {
    const hashedPassword = await bcrypt.hash("ValidPass1!", 10);
    User.findOne.mockResolvedValue({
      _id: "admin-1",
      email: "admin@example.com",
      role: "admin",
      password: hashedPassword,
      mfaEnabled: true,
      mfaSecret: "dummy",
      refreshTokens: [],
      save: jest.fn(),
    });

    const app = buildApp();
    const res = await request(app).post("/api/auth/login").send({
      email: "admin@example.com",
      password: "ValidPass1!",
    });

    expect(res.statusCode).toBe(403);
    expect(res.body.mfaRequired).toBe(true);
    expect(res.body.token).toBeUndefined();
    expect(res.headers["set-cookie"]).toBeUndefined();
  });

  it("issues tokens when valid MFA token is provided for admin login", async () => {
    const setup = createTotpProvisioning("admin@example.com");
    const secret = decryptMfaSecret(setup.encryptedSecret);
    const mfaToken = speakeasy.totp({ secret, encoding: "base32" });
    const hashedPassword = await bcrypt.hash("ValidPass1!", 10);
    User.findOne.mockResolvedValue({
      _id: "admin-1",
      name: "Admin",
      email: "admin@example.com",
      role: "admin",
      premium: false,
      password: hashedPassword,
      mfaEnabled: true,
      mfaSecret: setup.encryptedSecret,
      refreshTokens: [],
      save: jest.fn(),
    });

    const app = buildApp();
    const res = await request(app).post("/api/auth/login").send({
      email: "admin@example.com",
      password: "ValidPass1!",
      mfaToken,
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
    expect(res.headers["set-cookie"]).toBeDefined();
  });

  it("registers a normal user successfully", async () => {
    User.findOne.mockResolvedValue(null);
    const save = jest.fn().mockResolvedValue(undefined);
    User.mockImplementation(function MockUser(data) {
      Object.assign(this, data);
      this.save = save;
    });

    const app = buildApp();

    const res = await request(app).post("/api/auth/register").send({
      name: "Test User",
      email: "user@example.com",
      password: "ValidPass1!",
      phone: "",
      avatarDataUrl: "",
    });

    expect(res.statusCode).toBe(201);
    expect(User).toHaveBeenCalledTimes(1);
    expect(save).toHaveBeenCalledTimes(1);
  });
});
