import express from "express";
import bcrypt from "bcryptjs";
import authMiddleware from "../middleware/authMiddleware.js";
import requireMFA from "../middleware/requireMFA.js";
import User from "../models/User.js";
import Submission from "../models/Submission.js";
import Comment from "../models/Comment.js";
import AnalyticsEvent from "../models/AnalyticsEvent.js";
import AuditLog from "../models/AuditLog.js";
import Note from "../models/Note.js";
import SupportRequest from "../models/SupportRequest.js";

const router = express.Router();
const JOB_STATUSES = new Set(["wishlist", "applied", "interview", "offer", "rejected"]);

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const sanitizeText = (value, max = 120) =>
  String(value || "")
    .trim()
    .slice(0, max);

const toISODate = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
};

const shuffle = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const pickOne = (arr, fallback = "") => {
  if (!Array.isArray(arr) || arr.length === 0) return fallback;
  return arr[Math.floor(Math.random() * arr.length)] || fallback;
};

const sameTaskList = (a = [], b = []) => {
  const listA = Array.isArray(a) ? a.map((t) => String(t?.text || "").trim()).filter(Boolean) : [];
  const listB = Array.isArray(b) ? b.map((t) => String(t?.text || "").trim()).filter(Boolean) : [];
  if (listA.length !== listB.length) return false;
  return listA.every((text, idx) => text === listB[idx]);
};

const parseFlexibleDate = (raw) => {
  if (raw === null || raw === undefined || raw === "") return null;
  if (raw instanceof Date) {
    return Number.isNaN(raw.getTime()) ? null : raw;
  }
  const text = String(raw).trim();
  if (!text) return null;

  // Support dd-mm-yyyy input as fallback.
  const dmy = text.match(/^(\d{2})-(\d{2})-(\d{4})$/);
  if (dmy) {
    const day = Number(dmy[1]);
    const month = Number(dmy[2]);
    const year = Number(dmy[3]);
    const parsed = new Date(Date.UTC(year, month - 1, day));
    if (
      !Number.isNaN(parsed.getTime()) &&
      parsed.getUTCFullYear() === year &&
      parsed.getUTCMonth() === month - 1 &&
      parsed.getUTCDate() === day
    ) {
      return parsed;
    }
    return null;
  }

  const parsed = new Date(text);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

const computePlacementReadiness = (user) => {
  const streak = Number(user?.loginStreak || 0);
  const solved = Number(user?.problemsSolved || 0);
  const weeklyXp = Array.isArray(user?.weeklyXp)
    ? user.weeklyXp.reduce((sum, entry) => sum + (Number(entry) || 0), 0)
    : 0;
  const skills = Array.isArray(user?.skills) ? user.skills : [];
  const avgSkillAccuracy = skills.length
    ? skills.reduce((sum, item) => sum + (Number(item?.accuracy) || 0), 0) / skills.length
    : 0;

  const consistency = (clamp(streak, 0, 14) / 14) * 30;
  const execution = (clamp(solved, 0, 150) / 150) * 30;
  const momentum = (clamp(weeklyXp, 0, 700) / 700) * 20;
  const skillDepth = (clamp(avgSkillAccuracy, 0, 100) / 100) * 20;
  const score = Math.round(consistency + execution + momentum + skillDepth);
  const label =
    score >= 85
      ? "Interview Ready"
      : score >= 70
      ? "Strong"
      : score >= 55
      ? "Building"
      : "Needs Focus";

  return { score, label };
};

const generateDailyFocusTasks = (user) => {
  const tasks = [];
  const pushTask = (text) => {
    const safe = sanitizeText(text, 180);
    if (!safe) return;
    if (tasks.some((item) => item.text === safe)) return;
    tasks.push({ text: safe, done: false });
  };

  const role = sanitizeText(user?.placementMode?.targetRole, 80);
  if (role) {
    pushTask(
      pickOne([
        `Complete one targeted mock test for ${role}.`,
        `Take one timed assessment focused on ${role} responsibilities.`,
        `Finish one role-specific practice test for ${role}.`,
      ])
    );
  } else {
    pushTask(
      pickOne([
        "Complete one timed mock test.",
        "Finish one 45-minute mixed practice test.",
        "Take one full mock and review errors immediately.",
      ])
    );
  }

  const weakSkills = (Array.isArray(user?.skills) ? user.skills : [])
    .filter((item) => item?.name)
    .sort((a, b) => (Number(a?.accuracy) || 0) - (Number(b?.accuracy) || 0))
    .slice(0, 2);
  weakSkills.forEach((skill) => {
    const count = pickOne([2, 2, 3], 2);
    pushTask(
      pickOne([
        `Solve ${count} problems in ${skill.name}.`,
        `Practice ${skill.name} for 40 minutes and solve ${count} focused questions.`,
        `Do ${count} ${skill.name} questions and write one takeaway per question.`,
      ])
    );
  });

  const focusAreas = shuffle((Array.isArray(user?.placementMode?.focusAreas)
    ? user.placementMode.focusAreas
    : []
  )
    .map((item) => sanitizeText(item, 50))
    .filter(Boolean)).slice(0, 2);
  focusAreas.forEach((area) => {
    pushTask(
      pickOne([
        `Review core concepts in ${area}.`,
        `Revise ${area} notes and create a 5-point quick sheet.`,
        `Spend 30 minutes on ${area} fundamentals and 10 minutes on recap.`,
      ])
    );
  });

  pushTask(
    pickOne([
      "Revise one previous mistake and note the fix.",
      "Pick one failed problem, re-solve it, and document what changed.",
      "Review one wrong submission and add a short prevention checklist.",
    ])
  );
  return tasks.slice(0, 5);
};

const generateFreshDailyFocusTasks = (user, previousTasks = []) => {
  let latest = generateDailyFocusTasks(user);
  for (let attempt = 0; attempt < 4; attempt += 1) {
    if (!sameTaskList(latest, previousTasks)) return latest;
    latest = generateDailyFocusTasks(user);
  }
  // Last resort: force at least one visible change.
  if (latest[latest.length - 1]) {
    latest[latest.length - 1] = {
      text: `${latest[latest.length - 1].text} (Alternate set)`,
      done: false,
    };
  }
  return latest;
};

const buildPlacementPayload = (user) => ({
  enabled: Boolean(user?.placementMode?.enabled),
  targetRole: user?.placementMode?.targetRole || "",
  targetCompany: user?.placementMode?.targetCompany || "",
  targetDate: user?.placementMode?.targetDate || null,
  focusAreas: Array.isArray(user?.placementMode?.focusAreas) ? user.placementMode.focusAreas : [],
  readinessScore: Number(user?.placementMode?.readinessScore) || 0,
  readinessLabel: user?.placementMode?.readinessLabel || "Not Ready",
  dailyFocus: {
    date: user?.placementMode?.dailyFocus?.date || "",
    tasks: Array.isArray(user?.placementMode?.dailyFocus?.tasks)
      ? user.placementMode.dailyFocus.tasks
      : [],
    generatedAt: user?.placementMode?.dailyFocus?.generatedAt || null,
  },
  jobApplications: Array.isArray(user?.placementMode?.jobApplications)
    ? user.placementMode.jobApplications
    : [],
  updatedAt: user?.placementMode?.updatedAt || null,
});

router.get("/dashboard", authMiddleware, (req, res) => {
  res.json({
    message: "Welcome to dashboard",
    user: req.user,
  });
});

router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user?.id).select("name email role premium");
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    return res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        premium: user.premium || false,
      },
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user?.id).select(
      "name email phone avatarDataUrl role premium"
    );
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    return res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        avatarDataUrl: user.avatarDataUrl || "",
        role: user.role,
        premium: user.premium || false,
      },
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.put("/profile", authMiddleware, async (req, res) => {
  try {
    const { name, phone, avatarDataUrl } = req.body || {};
    const user = await User.findById(req.user?.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    if (typeof name === "string" && name.trim()) {
      user.name = name.trim();
    }
    if (typeof phone === "string") {
      user.phone = phone.trim();
    }
    if (typeof avatarDataUrl === "string") {
      user.avatarDataUrl = avatarDataUrl.trim();
    }
    await user.save();
    return res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        avatarDataUrl: user.avatarDataUrl || "",
        role: user.role,
        premium: user.premium || false,
      },
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.get("/placement-mode", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user?.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const readiness = computePlacementReadiness(user);
    const today = toISODate(new Date());
    const hasTodayPlan = user.placementMode?.dailyFocus?.date === today;
    const hasTasks = Array.isArray(user.placementMode?.dailyFocus?.tasks)
      ? user.placementMode.dailyFocus.tasks.length > 0
      : false;

    user.placementMode = {
      ...(user.placementMode || {}),
      readinessScore: readiness.score,
      readinessLabel: readiness.label,
      updatedAt: new Date(),
    };

    if (!hasTodayPlan || !hasTasks) {
      user.placementMode.dailyFocus = {
        date: today,
        tasks: generateDailyFocusTasks(user),
        generatedAt: new Date(),
      };
    }

    await user.save();
    return res.json({ placementMode: buildPlacementPayload(user) });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.put("/placement-mode", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user?.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const { enabled, targetRole, targetCompany, targetDate, focusAreas } = req.body || {};
    const normalizedFocus = Array.isArray(focusAreas)
      ? Array.from(
          new Set(
            focusAreas
              .map((item) => sanitizeText(item, 50))
              .filter(Boolean)
          )
        ).slice(0, 10)
      : user.placementMode?.focusAreas || [];
    const parsedTargetDate = parseFlexibleDate(targetDate);
    if (targetDate && !parsedTargetDate) {
      return res.status(400).json({ error: "Invalid targetDate" });
    }

    user.placementMode = {
      ...(user.placementMode || {}),
      enabled: typeof enabled === "boolean" ? enabled : Boolean(user.placementMode?.enabled),
      targetRole:
        typeof targetRole === "string"
          ? sanitizeText(targetRole, 80)
          : user.placementMode?.targetRole || "",
      targetCompany:
        typeof targetCompany === "string"
          ? sanitizeText(targetCompany, 80)
          : user.placementMode?.targetCompany || "",
      targetDate:
        targetDate === null
          ? null
          : targetDate
          ? parsedTargetDate
          : user.placementMode?.targetDate || null,
      focusAreas: normalizedFocus,
      updatedAt: new Date(),
    };

    const readiness = computePlacementReadiness(user);
    user.placementMode.readinessScore = readiness.score;
    user.placementMode.readinessLabel = readiness.label;

    await user.save();
    return res.json({ placementMode: buildPlacementPayload(user) });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.post("/placement-mode/daily-focus/regenerate", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user?.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    const previousTasks = Array.isArray(user.placementMode?.dailyFocus?.tasks)
      ? user.placementMode.dailyFocus.tasks
      : [];
    user.placementMode = {
      ...(user.placementMode || {}),
      dailyFocus: {
        date: toISODate(new Date()),
        tasks: generateFreshDailyFocusTasks(user, previousTasks),
        generatedAt: new Date(),
      },
      updatedAt: new Date(),
    };
    await user.save();
    return res.json({ dailyFocus: user.placementMode.dailyFocus });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.patch("/placement-mode/daily-focus/:taskIndex", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user?.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const taskIndex = Number(req.params.taskIndex);
    if (!Number.isInteger(taskIndex) || taskIndex < 0) {
      return res.status(400).json({ error: "Invalid task index" });
    }
    const tasks = Array.isArray(user.placementMode?.dailyFocus?.tasks)
      ? user.placementMode.dailyFocus.tasks
      : [];
    if (!tasks[taskIndex]) {
      return res.status(404).json({ error: "Task not found" });
    }
    const done = Boolean(req.body?.done);
    tasks[taskIndex].done = done;
    user.markModified("placementMode.dailyFocus.tasks");
    user.placementMode.updatedAt = new Date();
    await user.save();
    return res.json({ dailyFocus: user.placementMode.dailyFocus });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.post("/placement-mode/jobs", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user?.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const company = sanitizeText(req.body?.company, 100);
    const role = sanitizeText(req.body?.role, 100);
    const status = sanitizeText(req.body?.status, 20).toLowerCase();
    const link = sanitizeText(req.body?.link, 300);
    const notes = sanitizeText(req.body?.notes, 500);
    const appliedAtRaw = req.body?.appliedAt ? new Date(req.body.appliedAt) : new Date();
    const appliedAt = Number.isNaN(appliedAtRaw.getTime()) ? new Date() : appliedAtRaw;

    if (!company || !role) {
      return res.status(400).json({ error: "company and role are required" });
    }

    const nextStatus = JOB_STATUSES.has(status) ? status : "applied";
    const item = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      company,
      role,
      status: nextStatus,
      link,
      notes,
      appliedAt,
      updatedAt: new Date(),
    };

    const existing = Array.isArray(user.placementMode?.jobApplications)
      ? user.placementMode.jobApplications
      : [];
    user.placementMode = {
      ...(user.placementMode || {}),
      jobApplications: [item, ...existing].slice(0, 200),
      updatedAt: new Date(),
    };
    await user.save();
    return res.json({ jobApplications: user.placementMode.jobApplications });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.patch("/placement-mode/jobs/:jobId", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user?.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    const jobs = Array.isArray(user.placementMode?.jobApplications)
      ? user.placementMode.jobApplications
      : [];
    const index = jobs.findIndex((item) => item.id === req.params.jobId);
    if (index === -1) {
      return res.status(404).json({ error: "Job not found" });
    }

    const updates = req.body || {};
    if (typeof updates.company === "string") jobs[index].company = sanitizeText(updates.company, 100);
    if (typeof updates.role === "string") jobs[index].role = sanitizeText(updates.role, 100);
    if (typeof updates.status === "string") {
      const nextStatus = sanitizeText(updates.status, 20).toLowerCase();
      if (JOB_STATUSES.has(nextStatus)) jobs[index].status = nextStatus;
    }
    if (typeof updates.link === "string") jobs[index].link = sanitizeText(updates.link, 300);
    if (typeof updates.notes === "string") jobs[index].notes = sanitizeText(updates.notes, 500);
    if (updates.appliedAt) {
      const parsed = new Date(updates.appliedAt);
      if (!Number.isNaN(parsed.getTime())) jobs[index].appliedAt = parsed;
    }
    jobs[index].updatedAt = new Date();

    user.markModified("placementMode.jobApplications");
    user.placementMode.updatedAt = new Date();
    await user.save();
    return res.json({ jobApplications: user.placementMode.jobApplications });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.delete("/placement-mode/jobs/:jobId", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user?.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    const jobs = Array.isArray(user.placementMode?.jobApplications)
      ? user.placementMode.jobApplications
      : [];
    user.placementMode.jobApplications = jobs.filter((item) => item.id !== req.params.jobId);
    user.placementMode.updatedAt = new Date();
    user.markModified("placementMode.jobApplications");
    await user.save();
    return res.json({ jobApplications: user.placementMode.jobApplications });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.post("/placement-mode/reset", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user?.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const readiness = computePlacementReadiness(user);
    const today = toISODate(new Date());

    user.placementMode = {
      enabled: false,
      targetRole: "",
      targetCompany: "",
      targetDate: null,
      focusAreas: [],
      readinessScore: readiness.score,
      readinessLabel: readiness.label,
      dailyFocus: {
        date: today,
        tasks: [],
        generatedAt: new Date(),
      },
      jobApplications: [],
      updatedAt: new Date(),
    };

    user.placementMode.dailyFocus.tasks = generateDailyFocusTasks(user);

    await user.save();
    return res.json({ placementMode: buildPlacementPayload(user) });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.post("/reset-data", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user?.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    user.phone = "";
    user.avatarDataUrl = "";
    user.xp = 0;
    user.streak = 0;
    user.loginStreak = 0;
    user.lastLoginAt = null;
    user.streakSaves = 1;
    user.lastStreakSaveAt = null;
    user.dailyChallengeStreak = 0;
    user.lastDailyChallengeAt = null;
    user.dailyChallengeHistory = [];
    user.weeklyGoal = { target: 5, weekStart: null };
    user.problemsAttempted = 0;
    user.problemsSolved = 0;
    user.attemptsByProblem = [];
    user.solvedProblems = [];
    user.skills = [];
    user.dailySolved = [0, 0, 0, 0, 0, 0, 0];
    user.weeklyXp = [0, 0, 0, 0, 0, 0, 0];
    user.weeklyXpWeekStart = null;
    user.weeklyXpHistory = [];
    user.lastSolvedAt = null;
    user.planner = { days: [] };
    user.placementMode = { dailyFocus: { tasks: [] }, jobApplications: [] };
    user.courses = [];

    await user.save();
    await Submission.deleteMany({ userId: user._id });
    return res.json({ ok: true });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.get("/data-export", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user?.id).lean();
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const [submissions, comments, analyticsEvents, supportRequests, notes] = await Promise.all([
      Submission.find({ userId: user._id }).lean(),
      Comment.find({ userId: user._id }).lean(),
      AnalyticsEvent.find({ userId: user._id }).lean(),
      SupportRequest.find({ userId: user._id }).lean(),
      Note.find({ userId: user._id }).lean(),
    ]);

    // Provide a single JSON export to support privacy portability requests.
    return res.json({
      exportedAt: new Date().toISOString(),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        role: user.role,
        premium: user.premium || false,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      profile: {
        planner: user.planner || { days: [] },
        placementMode: user.placementMode || { dailyFocus: { tasks: [] }, jobApplications: [] },
        courses: user.courses || [],
        skills: user.skills || [],
        aptitude: user.aptitude || { history: [] },
        adaptive: user.adaptive || { topics: [] },
      },
      submissions,
      comments,
      analyticsEvents,
      supportRequests,
      notes,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.delete("/delete-account", authMiddleware, requireMFA, async (req, res) => {
  try {
    const password = String(req.body?.password || "");
    if (!password) {
      return res.status(400).json({ error: "Password is required to delete account." });
    }

    const user = await User.findById(req.user?.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const passwordOk = await bcrypt.compare(password, user.password);
    if (!passwordOk) {
      return res.status(401).json({ error: "Invalid password." });
    }

    const userId = user._id;
    await Promise.all([
      Submission.deleteMany({ userId }),
      Comment.deleteMany({ userId }),
      AnalyticsEvent.deleteMany({ userId }),
      Note.deleteMany({ userId }),
      SupportRequest.deleteMany({ userId }),
      AuditLog.deleteMany({ $or: [{ actorId: userId }, { targetUserId: userId }] }),
    ]);
    await User.deleteOne({ _id: userId });

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
    });

    return res.json({ ok: true });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

export default router;
