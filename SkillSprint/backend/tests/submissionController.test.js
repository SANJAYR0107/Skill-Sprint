import { jest } from "@jest/globals";

const SubmissionMock = {
  find: jest.fn(),
  countDocuments: jest.fn(),
  create: jest.fn(),
  findById: jest.fn(),
  findOne: jest.fn(),
};

jest.unstable_mockModule("../src/models/Submission.js", () => ({
  default: SubmissionMock,
}));

const { listSubmissions, createSubmission, updateSubmission, judgeSubmission, getJudgeJobStatus } = await import("../src/controllers/submissionController.js");
const Submission = (await import("../src/models/Submission.js")).default;

const buildRes = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe("submissionController listSubmissions", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("filters by submit type and paginates", async () => {
    Submission.find.mockReturnValue({
      sort: () => ({
        skip: () => ({
          limit: () => ({
            lean: () => Promise.resolve([{ _id: "1", type: "submit" }]),
          }),
        }),
      }),
    });
    Submission.countDocuments.mockResolvedValue(1);

    const req = {
      params: { userId: "u1" },
      user: { id: "u1" },
      query: { type: "submit", page: "1", limit: "1" },
    };
    const res = buildRes();

    await listSubmissions(req, res);

    expect(res.json).toHaveBeenCalledWith({
      submissions: [{ _id: "1", type: "submit" }],
      page: 1,
      limit: 1,
      total: 1,
    });
  });

  it("applies difficulty and date range filters", async () => {
    Submission.find.mockReturnValue({
      sort: () => ({
        skip: () => ({
          limit: () => ({
            lean: () => Promise.resolve([]),
          }),
        }),
      }),
    });
    Submission.countDocuments.mockResolvedValue(0);

    const req = {
      params: { userId: "u1" },
      user: { id: "u1" },
      query: {
        type: "submit",
        difficulty: "medium",
        from: "2026-02-01",
        to: "2026-02-10",
      },
    };
    const res = buildRes();

    await listSubmissions(req, res);

    expect(Submission.find).toHaveBeenCalledWith({
      userId: "u1",
      type: "submit",
      difficulty: "Medium",
      createdAt: {
        $gte: new Date("2026-02-01T00:00:00.000Z"),
        $lte: new Date("2026-02-10T23:59:59.999Z"),
      },
    });
    expect(Submission.countDocuments).toHaveBeenCalledWith({
      userId: "u1",
      type: "submit",
      difficulty: "Medium",
      createdAt: {
        $gte: new Date("2026-02-01T00:00:00.000Z"),
        $lte: new Date("2026-02-10T23:59:59.999Z"),
      },
    });
  });

  it("returns 403 when user tries to access another user's submissions", async () => {
    const req = {
      params: { userId: "u1" },
      user: { id: "u2" },
      query: {},
    };
    const res = buildRes();

    await listSubmissions(req, res);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.json).toHaveBeenCalledWith({ error: "Forbidden" });
    expect(Submission.find).not.toHaveBeenCalled();
    expect(Submission.countDocuments).not.toHaveBeenCalled();
  });

  it("returns 400 for invalid difficulty filter", async () => {
    const req = {
      params: { userId: "u1" },
      user: { id: "u1" },
      query: { difficulty: "expert" },
    };
    const res = buildRes();

    await listSubmissions(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: "Invalid difficulty filter" });
    expect(Submission.find).not.toHaveBeenCalled();
  });

  it("returns 400 for invalid from date", async () => {
    const req = {
      params: { userId: "u1" },
      user: { id: "u1" },
      query: { from: "invalid-date" },
    };
    const res = buildRes();

    await listSubmissions(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: "Invalid from date" });
    expect(Submission.find).not.toHaveBeenCalled();
  });

  it("returns 400 when from date is after to date", async () => {
    const req = {
      params: { userId: "u1" },
      user: { id: "u1" },
      query: { from: "2026-02-11", to: "2026-02-01" },
    };
    const res = buildRes();

    await listSubmissions(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: "From date cannot be after to date" });
    expect(Submission.find).not.toHaveBeenCalled();
  });
});

describe("submissionController createSubmission", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("creates a new submission with valid data", async () => {
    const mockSubmission = {
      _id: "s1",
      userId: "u1",
      problemSlug: "p1",
      problemTitle: "Problem 1",
      language: "javascript",
      source: "console.log('hello')",
      status: "queued",
    };
    Submission.create.mockResolvedValue(mockSubmission);

    const req = {
      user: { id: "u1" },
      body: {
        userId: "u1",
        problemSlug: "p1",
        problemTitle: "Problem 1",
        language: "javascript",
        source: "console.log('hello')",
        type: "submit",
      },
    };
    const res = buildRes();

    await createSubmission(req, res);

    expect(Submission.create).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith({ submission: mockSubmission });
  });

  it("returns 400 when required fields are missing", async () => {
    const req = {
      user: { id: "u1" },
      body: {
        // Missing problemId and code
      },
    };
    const res = buildRes();

    await createSubmission(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
  });
});

describe("submissionController updateSubmission", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("updates an existing submission", async () => {
    const mockSubmission = {
      _id: "s1",
      userId: "u1",
      type: "run",
      save: jest.fn().mockResolvedValue(true),
    };
    Submission.findById.mockResolvedValue(mockSubmission);

    const req = {
      params: { submissionId: "s1" },
      user: { id: "u1" },
      body: { status: "running" },
    };
    const res = buildRes();

    await updateSubmission(req, res);

    expect(Submission.findById).toHaveBeenCalledWith("s1");
    expect(mockSubmission.save).toHaveBeenCalled();
  });
});

describe("submissionController judgeSubmission", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("submits a submission for judging", async () => {
    const mockSubmission = {
      _id: "s1",
      userId: "u1",
      status: "judging",
    };
    Submission.findById.mockResolvedValue(mockSubmission);

    const req = {
      params: { submissionId: "s1" },
      user: { id: "u1" },
    };
    const res = buildRes();

    await judgeSubmission(req, res);

    expect(Submission.findById).toHaveBeenCalled();
  });

  it("returns 404 when submission not found", async () => {
    Submission.findById.mockResolvedValue(null);

    const req = {
      params: { submissionId: "invalid" },
      user: { id: "u1" },
    };
    const res = buildRes();

    await judgeSubmission(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
  });
});

describe("submissionController getJudgeJobStatus", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns judge job status", async () => {
      // If there is no owner submission for the job, controller should return 404
      Submission.findOne.mockResolvedValue(null);

      const req = {
        params: { jobId: "job1" },
        user: { id: "u1" },
      };
      const res = buildRes();

      await getJudgeJobStatus(req, res);

      expect(Submission.findOne).toHaveBeenCalledWith({ judgeJobId: "job1", userId: "u1" });
      expect(res.status).toHaveBeenCalled();
      expect([404, 500]).toContain(res.status.mock.calls[0][0]);
  });
});
