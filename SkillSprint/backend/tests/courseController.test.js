import { jest } from "@jest/globals";

const UserMock = {
  findById: jest.fn(),
};

jest.unstable_mockModule("../src/models/User.js", () => ({
  default: UserMock,
}));

const { listCourses, getCourse, completeLesson, incompleteLesson } = await import(
  "../src/controllers/courseController.js"
);
const User = (await import("../src/models/User.js")).default;

const buildRes = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe("courseController", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("listCourses", () => {
    it("returns all available courses for user", async () => {
      const mockUser = { _id: "u1", solvedProblems: ["intro-1"] };
      User.findById.mockReturnValue({ lean: jest.fn().mockResolvedValue(mockUser) });

      const req = { user: { id: "u1" } };
      const res = buildRes();

      await listCourses(req, res);

      expect(User.findById).toHaveBeenCalledWith("u1");
      expect(res.json).toHaveBeenCalled();
    });

    it("filters courses by difficulty if provided", async () => {
      const mockUser = { _id: "u1", solvedProblems: [] };
      User.findById.mockReturnValue({ lean: jest.fn().mockResolvedValue(mockUser) });

      const req = {
        user: { id: "u1" },
        query: { difficulty: "beginner" },
      };
      const res = buildRes();

      await listCourses(req, res);

      expect(User.findById).toHaveBeenCalledWith("u1");
      expect(res.json).toHaveBeenCalled();
    });

    it("handles errors gracefully", async () => {
      // Simulate failure when calling .lean()
      User.findById.mockReturnValue({ lean: jest.fn().mockRejectedValue(new Error("Database error")) });

      const req = { user: { id: "u1" } };
      const res = buildRes();

      await listCourses(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
    });
  });

  describe("getCourse", () => {
    it("returns a single course with lessons", async () => {
      const mockUser = { _id: "u1", solvedProblems: [] };
      User.findById.mockReturnValue({ lean: jest.fn().mockResolvedValue(mockUser) });

      const req = {
        params: { slug: "dsa-foundations" },
        user: { id: "u1" },
      };
      const res = buildRes();

      await getCourse(req, res);

      expect(User.findById).toHaveBeenCalledWith("u1");
      expect(res.json).toHaveBeenCalled();
    });

    it("returns 404 when course not found", async () => {
      const mockUser = { _id: "u1", solvedProblems: [] };
      User.findById.mockReturnValue({ lean: jest.fn().mockResolvedValue(mockUser) });

      const req = {
        params: { slug: "nonexistent" },
        user: { id: "u1" },
      };
      const res = buildRes();

      await getCourse(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
    });
  });

  describe("completeLesson", () => {
    it("marks a lesson as completed", async () => {
      // user without courses initially
      const mockUser = { _id: "u1", courses: [], save: jest.fn().mockResolvedValue(true) };
      User.findById.mockResolvedValue(mockUser);

      const req = {
        params: { slug: "dsa-foundations" },
        body: { index: 0 },
        user: { id: "u1" },
      };
      const res = buildRes();

      await completeLesson(req, res);

      expect(User.findById).toHaveBeenCalledWith("u1");
      expect(mockUser.save).toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ ok: true }));
    });

    it("returns 400 for invalid index", async () => {
      const mockUser = { _id: "u1", courses: [], save: jest.fn().mockResolvedValue(true) };
      User.findById.mockResolvedValue(mockUser);

      const req = {
        params: { slug: "dsa-foundations" },
        body: { index: 999 },
        user: { id: "u1" },
      };
      const res = buildRes();

      await completeLesson(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
    });

    it("requires course and lesson IDs", async () => {
      const req = {
        params: { slug: "dsa-foundations" },
        user: { id: "u1" },
      };
      const res = buildRes();

      await completeLesson(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
    });
  });

  describe("incompleteLesson", () => {
    it("marks a lesson as incomplete", async () => {
      const mockUser = { _id: "u1", courses: [{ slug: "dsa-foundations", completedLessons: [0] }], save: jest.fn().mockResolvedValue(true) };
      User.findById.mockResolvedValue(mockUser);

      const req = {
        params: { slug: "dsa-foundations" },
        body: { index: 0 },
        user: { id: "u1" },
      };
      const res = buildRes();

      await incompleteLesson(req, res);

      expect(User.findById).toHaveBeenCalledWith("u1");
      expect(mockUser.save).toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ ok: true }));
    });

    it("requires course and lesson IDs", async () => {
      const req = {
        params: { slug: "dsa-foundations" },
        user: { id: "u1" },
      };
      const res = buildRes();

      await incompleteLesson(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
    });
  });
});
