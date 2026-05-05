import express from "express";
import bcrypt from "bcryptjs";
import request from "supertest";
import { jest } from "@jest/globals";

// Set environment BEFORE importing modules
process.env.NODE_ENV = "production"; // Strict rate limiting (max 8)
process.env.JWT_SECRET = "test-secret";
process.env.REFRESH_TOKEN_SECRET = "test-refresh-token-secret-which-is-very-long";

jest.unstable_mockModule("../src/models/User.js", () => ({
  default: {
    findOne: jest.fn(),
  },
}));

const { default: User } = await import("../src/models/User.js");
const { default: authRoutes } = await import("../src/routes/authRoutes.js");

describe("auth rate limiting", () => {
  beforeAll(() => {
    // Environment already set above
  });

  afterAll(() => {
    delete process.env.NODE_ENV; // Clean up
  });

  beforeEach(() => {
    User.findOne.mockReset();
    User.findOne.mockResolvedValue(null);
  });

  it("blocks repeated failed login attempts", async () => {
    const app = express();
    app.set("trust proxy", 1);
    app.use(express.json());
    app.use("/api/auth", authRoutes);

    let lastResponse = null;
    for (let i = 0; i < 9; i += 1) {
      lastResponse = await request(app)
        .post("/api/auth/login")
        .set("X-Forwarded-For", "1.1.1.1")
        .send({
          email: "user@example.com",
          password: "WrongPass1!",
        });
    }

    expect(lastResponse.statusCode).toBe(429);
    expect(lastResponse.body.error).toMatch(/failed login attempts/i);
  });

  it("locks account for 15 minutes after repeated bad password attempts", async () => {
    const hashedPassword = await bcrypt.hash("CorrectPass1!", 10);
    const user = {
      _id: "user1",
      email: "user@example.com",
      password: hashedPassword,
      failedLoginAttempts: 0,
      lockUntil: null,
      refreshTokens: [],
      save: jest.fn(async function save() {
        return this;
      }),
    };
    User.findOne.mockResolvedValue(user);

    const app = express();
    app.set("trust proxy", 1);
    app.use(express.json());
    app.use("/api/auth", authRoutes);

    let response = null;
    for (let i = 0; i < 5; i += 1) {
      response = await request(app)
        .post("/api/auth/login")
        .set("X-Forwarded-For", "2.2.2.2")
        .send({
          email: "user@example.com",
          password: "WrongPass1!",
        });
    }

    expect(response.statusCode).toBe(423);
    expect(response.body.message).toMatch(/temporarily locked/i);
    expect(user.lockUntil).toBeTruthy();
  });
});
