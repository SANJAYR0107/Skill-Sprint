import express from "express";
import request from "supertest";
import { jest } from "@jest/globals";

const listComments = jest.fn((req, res) => {
  res.json({ ok: true, comments: [] });
});
const createComment = jest.fn((req, res) => {
  res.status(201).json({ ok: true, created: true });
});
const flagComment = jest.fn((req, res) => {
  res.json({ ok: true, flagged: true });
});

jest.unstable_mockModule("../src/controllers/commentController.js", () => ({
  listComments,
  createComment,
  flagComment,
}));

jest.unstable_mockModule("../src/middleware/authMiddleware.js", () => ({
  default: (req, _res, next) => {
    req.user = { id: "u1", role: "user" };
    next();
  },
}));

const { default: commentRoutes } = await import("../src/routes/commentRoutes.js");

describe("comment routes", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const buildApp = () => {
    const app = express();
    app.set("trust proxy", 1);
    app.use(express.json());
    app.use("/api/comments", commentRoutes);
    return app;
  };

  it("serves comment list endpoint", async () => {
    const app = buildApp();
    const res = await request(app).get("/api/comments/problem-1");

    expect(res.statusCode).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(listComments).toHaveBeenCalledTimes(1);
  });

  it("enforces read limiter after burst traffic", async () => {
    const app = buildApp();
    let lastRes = null;
    for (let i = 0; i < 121; i += 1) {
      lastRes = await request(app)
        .get("/api/comments/problem-1")
        .set("X-Forwarded-For", "3.3.3.3");
    }

    expect(lastRes.statusCode).toBe(429);
    expect(lastRes.body.error).toMatch(/Too many comment requests/i);
  });

  it("accepts authenticated create and flag actions", async () => {
    const app = buildApp();

    const createRes = await request(app).post("/api/comments/problem-1").send({
      body: "Nice explanation",
    });
    const flagRes = await request(app).post("/api/comments/flag/c1").send({});

    expect(createRes.statusCode).toBe(201);
    expect(flagRes.statusCode).toBe(200);
    expect(createComment).toHaveBeenCalledTimes(1);
    expect(flagComment).toHaveBeenCalledTimes(1);
  });
});
