import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import request from "supertest";
import { jest } from "@jest/globals";

jest.unstable_mockModule("../src/models/User.js", () => ({
  default: {
    findById: jest.fn(),
    deleteOne: jest.fn(),
  },
}));
jest.unstable_mockModule("../src/models/Submission.js", () => ({
  default: {
    find: jest.fn(),
    deleteMany: jest.fn(),
  },
}));
jest.unstable_mockModule("../src/models/Comment.js", () => ({
  default: {
    find: jest.fn(),
    deleteMany: jest.fn(),
  },
}));
jest.unstable_mockModule("../src/models/AnalyticsEvent.js", () => ({
  default: {
    find: jest.fn(),
    deleteMany: jest.fn(),
  },
}));
jest.unstable_mockModule("../src/models/AuditLog.js", () => ({
  default: {
    deleteMany: jest.fn(),
  },
}));
jest.unstable_mockModule("../src/models/Note.js", () => ({
  default: {
    find: jest.fn(),
    deleteMany: jest.fn(),
  },
}));
jest.unstable_mockModule("../src/models/SupportRequest.js", () => ({
  default: {
    find: jest.fn(),
    deleteMany: jest.fn(),
  },
}));

const { default: User } = await import("../src/models/User.js");
const { default: Submission } = await import("../src/models/Submission.js");
const { default: Comment } = await import("../src/models/Comment.js");
const { default: AnalyticsEvent } = await import("../src/models/AnalyticsEvent.js");
const { default: AuditLog } = await import("../src/models/AuditLog.js");
const { default: Note } = await import("../src/models/Note.js");
const { default: SupportRequest } = await import("../src/models/SupportRequest.js");
const { default: userRoutes } = await import("../src/routes/userRoutes.js");

describe("user privacy routes", () => {
  beforeAll(() => {
    process.env.JWT_SECRET = "test-secret";
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const buildApp = () => {
    const app = express();
    app.use(express.json());
    app.use("/api/users", userRoutes);
    return app;
  };

  const authHeader = () => {
    const token = jwt.sign({ id: "507f1f77bcf86cd799439011", role: "user" }, process.env.JWT_SECRET);
    return { Authorization: `Bearer ${token}` };
  };

  it("exports user data as JSON payload", async () => {
    User.findById.mockReturnValue({
      lean: jest.fn().mockResolvedValue({
        _id: "507f1f77bcf86cd799439011",
        name: "Test User",
        email: "user@example.com",
        role: "user",
        premium: false,
        planner: { days: [] },
        placementMode: { dailyFocus: { tasks: [] }, jobApplications: [] },
        courses: [],
        skills: [],
        aptitude: { history: [] },
        adaptive: { topics: [] },
      }),
    });
    Submission.find.mockReturnValue({ lean: jest.fn().mockResolvedValue([]) });
    Comment.find.mockReturnValue({ lean: jest.fn().mockResolvedValue([]) });
    AnalyticsEvent.find.mockReturnValue({ lean: jest.fn().mockResolvedValue([]) });
    SupportRequest.find.mockReturnValue({ lean: jest.fn().mockResolvedValue([]) });
    Note.find.mockReturnValue({ lean: jest.fn().mockResolvedValue([]) });

    const app = buildApp();
    const res = await request(app).get("/api/users/data-export").set(authHeader());

    expect(res.statusCode).toBe(200);
    expect(res.body.user.email).toBe("user@example.com");
    expect(Array.isArray(res.body.submissions)).toBe(true);
  });

  it("deletes account after password confirmation", async () => {
    User.findById.mockResolvedValue({
      _id: "507f1f77bcf86cd799439011",
      password: await bcrypt.hash("ValidPass1!", 10),
    });
    Submission.deleteMany.mockResolvedValue({ deletedCount: 1 });
    Comment.deleteMany.mockResolvedValue({ deletedCount: 1 });
    AnalyticsEvent.deleteMany.mockResolvedValue({ deletedCount: 1 });
    Note.deleteMany.mockResolvedValue({ deletedCount: 1 });
    SupportRequest.deleteMany.mockResolvedValue({ deletedCount: 1 });
    AuditLog.deleteMany.mockResolvedValue({ deletedCount: 1 });
    User.deleteOne.mockResolvedValue({ deletedCount: 1 });

    const app = buildApp();
    const res = await request(app)
      .delete("/api/users/delete-account")
      .set(authHeader())
      .send({ password: "ValidPass1!" });

    expect(res.statusCode).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(User.deleteOne).toHaveBeenCalled();
  });
});
