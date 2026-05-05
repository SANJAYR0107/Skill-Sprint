import Submission from "../models/Submission.js";
import User from "../models/User.js";
import { applySolvedProblem } from "../services/statsService.js";
import { getProblemBySlug } from "../services/problemBank.js";
import { updateAdaptiveAfterJudge } from "../services/adaptiveDifficulty.js";
import { computeSubmissionScore } from "../services/scoringEngine.js";
import { enqueueJudgeJob, getJudgeJob } from "../services/judgeQueue.js";

const KNOWN_SKILLS = new Set(["DSA", "Web", "Java", "Python"]);
const resolveSkill = (inputSkill, language) => {
  const raw = String(inputSkill || "").trim();
  if (KNOWN_SKILLS.has(raw)) return raw;

  const lang = String(language || "").trim().toLowerCase();
  if (lang === "python") return "Python";
  if (lang === "java") return "Java";
  return "DSA";
};

export const createSubmission = async (req, res) => {
  try {
    const { userId, problemSlug, problemTitle, language, type, skill, difficulty, source } = req.body || {};
    if (!userId || !problemSlug || !problemTitle || !language) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    if (req.user?.id !== userId) {
      return res.status(403).json({ error: "Forbidden" });
    }
    if (type === "submit" && (!source || !String(source).trim())) {
      return res.status(400).json({ error: "Source is required for submit" });
    }

    const submission = await Submission.create({
      userId,
      problemSlug,
      problemTitle,
      language,
      source: typeof source === "string" ? source : "",
      skill: resolveSkill(skill, language),
      difficulty: difficulty || "Easy",
      type: type === "submit" ? "submit" : "run",
      status: "queued",
    });

    return res.json({ submission });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const updateSubmission = async (req, res) => {
  try {
    const { submissionId } = req.params;
    const { status, passedCount, totalCount, elapsedSeconds, error, results } = req.body || {};

    const submission = await Submission.findById(submissionId);
    if (!submission) {
      return res.status(404).json({ error: "Submission not found" });
    }
    if (String(submission.userId) !== req.user?.id) {
      return res.status(403).json({ error: "Forbidden" });
    }
    if (submission.type === "submit") {
      return res.status(403).json({ error: "Submit results are server-judged." });
    }

    if (status) submission.status = status;
    if (typeof passedCount === "number") submission.passedCount = passedCount;
    if (typeof totalCount === "number") submission.totalCount = totalCount;
    if (typeof elapsedSeconds === "number") submission.elapsedSeconds = elapsedSeconds;
    if (typeof error === "string") submission.error = error;
    if (Array.isArray(results)) submission.results = results;

    const nextStatus = status || submission.status;
    if (submission.type === "submit" && nextStatus === "passed" && !submission.statsApplied) {
      const user = await User.findById(submission.userId);
      if (user) {
        applySolvedProblem(user, {
          passed: true,
          skill: submission.skill || "DSA",
          difficulty: submission.difficulty || "Easy",
          slug: submission.problemSlug,
        });
        await user.save();
        submission.statsApplied = true;
      }
    }

    await submission.save();
    return res.json({ submission });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const listSubmissions = async (req, res) => {
  try {
    const { userId } = req.params;
    if (req.user?.id !== userId) {
      return res.status(403).json({ error: "Forbidden" });
    }
    const { type, status, slug, difficulty, from, to, page = "1", limit = "20" } = req.query || {};
    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(50, Math.max(1, Number(limit) || 20));
    const query = { userId };
    const allowedDifficulties = ["easy", "medium", "hard"];
    if (type === "submit") {
      query.type = "submit";
    } else if (type === "run") {
      query.type = "run";
    }
    if (status && ["queued", "running", "passed", "failed", "error"].includes(status)) {
      query.status = status;
    }
    if (slug) {
      query.problemSlug = slug;
    }
    if (difficulty) {
      const normalizedDifficulty = String(difficulty).toLowerCase();
      if (!allowedDifficulties.includes(normalizedDifficulty)) {
        return res.status(400).json({ error: "Invalid difficulty filter" });
      }
      query.difficulty =
        normalizedDifficulty.charAt(0).toUpperCase() + normalizedDifficulty.slice(1);
    }
    if (from || to) {
      const fromDate = from ? new Date(`${from}T00:00:00.000Z`) : null;
      const toDate = to ? new Date(`${to}T23:59:59.999Z`) : null;

      if (from && Number.isNaN(fromDate.getTime())) {
        return res.status(400).json({ error: "Invalid from date" });
      }
      if (to && Number.isNaN(toDate.getTime())) {
        return res.status(400).json({ error: "Invalid to date" });
      }
      if (fromDate && toDate && fromDate > toDate) {
        return res.status(400).json({ error: "From date cannot be after to date" });
      }

      query.createdAt = {};
      if (fromDate) query.createdAt.$gte = fromDate;
      if (toDate) query.createdAt.$lte = toDate;
    }

    const [submissions, total] = await Promise.all([
      Submission.find(query)
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .lean(),
      Submission.countDocuments(query),
    ]);
    return res.json({
      submissions,
      page: pageNum,
      limit: limitNum,
      total,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const listMistakeAnalyses = async (req, res) => {
  try {
    const { submissionId } = req.params;
    const limit = Math.min(20, Math.max(1, Number(req.query?.limit) || 10));
    const submission = await Submission.findById(submissionId).lean();
    if (!submission) {
      return res.status(404).json({ error: "Submission not found" });
    }
    if (String(submission.userId) !== req.user?.id) {
      return res.status(403).json({ error: "Forbidden" });
    }
    const history = Array.isArray(submission.mistakeAnalyses)
      ? [...submission.mistakeAnalyses].sort(
          (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
        )
      : [];
    return res.json({ analyses: history.slice(0, limit) });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const saveMistakeAnalysis = async (req, res) => {
  try {
    const { submissionId } = req.params;
    const analysis = req.body?.analysis || {};
    const mode = String(req.body?.mode || "normal").toLowerCase() === "strict" ? "strict" : "normal";

    if (!analysis || typeof analysis !== "object") {
      return res.status(400).json({ error: "analysis is required." });
    }

    const submission = await Submission.findById(submissionId);
    if (!submission) {
      return res.status(404).json({ error: "Submission not found" });
    }
    if (String(submission.userId) !== req.user?.id) {
      return res.status(403).json({ error: "Forbidden" });
    }

    const item = {
      mistakeType: String(analysis.mistakeType || "").trim(),
      rootCause: String(analysis.rootCause || "").trim(),
      correctedApproach: Array.isArray(analysis.correctedApproach)
        ? analysis.correctedApproach.map((x) => String(x || "").trim()).filter(Boolean).slice(0, 8)
        : [],
      similarPracticeQuestions: Array.isArray(analysis.similarPracticeQuestions)
        ? analysis.similarPracticeQuestions.map((x) => String(x || "").trim()).filter(Boolean).slice(0, 5)
        : [],
      avoidChecklist: Array.isArray(analysis.avoidChecklist)
        ? analysis.avoidChecklist.map((x) => String(x || "").trim()).filter(Boolean).slice(0, 8)
        : [],
      mode,
      createdAt: new Date(),
    };

    if (!item.mistakeType || !item.rootCause) {
      return res.status(400).json({ error: "analysis is incomplete." });
    }

    const next = [item, ...(Array.isArray(submission.mistakeAnalyses) ? submission.mistakeAnalyses : [])].slice(0, 50);
    submission.mistakeAnalyses = next;
    await submission.save();
    return res.json({ analyses: next });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const judgeSubmission = async (req, res) => {
  try {
    const { submissionId } = req.params;
    const { elapsedSeconds } = req.body || {};

    const submission = await Submission.findById(submissionId);
    if (!submission) {
      return res.status(404).json({ error: "Submission not found" });
    }
    if (String(submission.userId) !== req.user?.id) {
      return res.status(403).json({ error: "Forbidden" });
    }
    if (submission.type !== "submit") {
      return res.status(400).json({ error: "Only submit submissions can be judged" });
    }
    if (!submission.source || !submission.source.trim()) {
      return res.status(400).json({ error: "Submission source is missing" });
    }

    const problem = getProblemBySlug(submission.problemSlug);
    if (!problem) {
      return res.status(404).json({ error: "Problem not found" });
    }
    const testcases = Array.isArray(problem.testcases) ? problem.testcases : [];
    if (testcases.length === 0) {
      return res.status(400).json({ error: "No automated testcases for this problem" });
    }

    submission.status = "running";
    if (typeof elapsedSeconds === "number") {
      submission.elapsedSeconds = elapsedSeconds;
    }
    await submission.save();

    const queuedAt = Date.now();
    const queueResult = await enqueueJudgeJob({
      language: submission.language,
      source: submission.source,
      testcases,
      problemSlug: submission.problemSlug,
    });
    const runner = queueResult?.result;
    if (queueResult?.jobId) {
      submission.judgeJobId = queueResult.jobId;
    }
    submission.judgeQueueMs = Math.max(0, Date.now() - queuedAt);

    if (!runner || !runner.ok) {
      submission.status = "error";
      submission.error = runner.error || "Failed to run tests.";
      submission.results = [];
      submission.scoreTotal = 0;
      submission.scoreBand = "needs_work";
      submission.scoreModelVersion = "v1";
      submission.scoreBreakdown = {
        accuracy: 0,
        efficiency: 0,
        timeDiscipline: 0,
        difficultyWeight: 0,
        consistency: 0,
      };
      await submission.save();
      return res.status(200).json({
        ok: false,
        error: submission.error,
        submission,
      });
    }

    const results = runner.results || [];
    const passedCount = results.filter((item) => item.passed).length;
    const totalCount = results.length;
    const fullPassed = totalCount > 0 && passedCount === totalCount;

    submission.status = fullPassed ? "passed" : "failed";
    submission.passedCount = passedCount;
    submission.totalCount = totalCount;
    submission.results = results;
    submission.error = "";
    const recent = await Submission.find({
      userId: submission.userId,
      type: "submit",
      problemSlug: submission.problemSlug,
      _id: { $ne: submission._id },
    })
      .sort({ createdAt: -1 })
      .limit(10)
      .select("status")
      .lean();
    const score = computeSubmissionScore({
      passedCount,
      totalCount,
      elapsedSeconds: submission.elapsedSeconds || 0,
      difficulty: submission.difficulty,
      recentStatuses: recent.map((row) => row.status),
    });
    submission.scoreTotal = score.scoreTotal;
    submission.scoreBand = score.scoreBand;
    submission.scoreModelVersion = score.scoreModelVersion;
    submission.scoreBreakdown = score.scoreBreakdown;

    if (!submission.statsApplied) {
      const user = await User.findById(submission.userId);
      if (user && submission.status === "passed") {
        applySolvedProblem(user, {
          passed: true,
          skill: submission.skill || "DSA",
          difficulty: submission.difficulty || "Easy",
          slug: submission.problemSlug,
        });
        submission.statsApplied = true;
      }
      if (user) {
        updateAdaptiveAfterJudge(user, {
          problem,
          passed: submission.status === "passed",
        });
        await user.save();
      }
    }

    await submission.save();
    return res.json({ ok: true, submission });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getJudgeJobStatus = async (req, res) => {
  try {
    const { jobId } = req.params;
    const ownerSubmission = await Submission.findOne({
      judgeJobId: jobId,
      userId: req.user?.id,
    })
      .select("_id")
      .lean();
    if (!ownerSubmission) {
      return res.status(404).json({ error: "Job not found" });
    }
    const job = await getJudgeJob(jobId);
    if (!job) return res.status(404).json({ error: "Job not found" });
    return res.json({ ok: true, job });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
