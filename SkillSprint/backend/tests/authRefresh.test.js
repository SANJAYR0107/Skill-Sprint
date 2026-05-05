import express from "express";
import cookieParser from "cookie-parser";
import request from "supertest";
import { jest } from "@jest/globals";
import { hashRefreshToken } from "../src/security/tokenSecurity.js";

const mockUser = (overrides = {}) => ({
  _id: "user1",
  refreshTokens: [],
  refreshToken: "",
  refreshTokenExpires: null,
  save: jest.fn(),
  ...overrides,
});

jest.unstable_mockModule("../src/models/User.js", () => ({
  default: {
    findOne: jest.fn(),
  },
}));

const { default: User } = await import("../src/models/User.js");
const { default: authRoutes } = await import("../src/routes/authRoutes.js");

describe("auth refresh", () => {
  beforeAll(() => {
    process.env.JWT_SECRET = "test-secret";
    process.env.REFRESH_TOKEN_SECRET = "test-refresh-token-secret-which-is-very-long";
  });

  const buildApp = () => {
    const app = express();
    app.use(express.json());
    app.use(cookieParser());
    app.use("/api/auth", authRoutes);
    return app;
  };

  it("returns 400 when refresh token missing", async () => {
    const app = buildApp();
    const res = await request(app).post("/api/auth/refresh");
    expect(res.statusCode).toBe(400);
  });

  it("refreshes token using cookie", async () => {
    const tokenValue = "refresh-1";
    const tokenHash = hashRefreshToken(tokenValue);
    const user = mockUser({
      refreshTokens: [{ tokenHash, expiresAt: new Date(Date.now() + 100000) }],
    });
    User.findOne.mockResolvedValue(user);

    const app = buildApp();
    const res = await request(app)
      .post("/api/auth/refresh")
      .set("Cookie", [`refreshToken=${tokenValue}`]);

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
    expect(res.headers["set-cookie"]).toBeDefined();
    expect(User.findOne).toHaveBeenCalledWith({ "refreshTokens.tokenHash": tokenHash });
    expect(user.refreshTokens).toHaveLength(1);
    expect(user.refreshTokens[0].tokenHash).not.toBe(tokenHash);
    expect(user.save).toHaveBeenCalled();
  });

  it("invalidates old refresh hash after rotation", async () => {
    const tokenValue = "refresh-2";
    const oldHash = hashRefreshToken(tokenValue);
    const user = mockUser({
      refreshTokens: [{ tokenHash: oldHash, expiresAt: new Date(Date.now() + 100000) }],
    });
    User.findOne.mockResolvedValue(user);

    const app = buildApp();
    const first = await request(app)
      .post("/api/auth/refresh")
      .set("Cookie", [`refreshToken=${tokenValue}`]);

    expect(first.statusCode).toBe(200);
    expect(user.refreshTokens.some((entry) => entry.tokenHash === oldHash)).toBe(false);
  });
});
