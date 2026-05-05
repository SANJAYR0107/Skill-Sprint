import mongoose from "mongoose";
import { refreshTokenSchema } from "./RefreshToken.js";

const plannerProblemSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true },
    title: { type: String, required: true },
    difficulty: { type: String, default: "Easy" },
    completed: { type: Boolean, default: false },
  },
  { _id: false }
);

const plannerTaskSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    completed: { type: Boolean, default: false },
  },
  { _id: false }
);

const plannerDaySchema = new mongoose.Schema(
  {
    day: { type: Number, required: true },
    title: { type: String, required: true },
    problems: { type: [plannerProblemSchema], default: [] },
    tasks: { type: [plannerTaskSchema], default: [] },
  },
  { _id: false }
);

const plannerSchema = new mongoose.Schema(
  {
    domain: { type: String, default: "DSA" },
    level: { type: String, default: "Beginner" },
    time: { type: String, default: "1 hr" },
    goal: { type: String, default: "Placements" },
    deadline: { type: String, default: "" },
    aiSummary: { type: String, default: "" },
    days: { type: [plannerDaySchema], default: [] },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    solved: { type: Number, default: 0 },
    attempted: { type: Number, default: 0 },
    total: { type: Number, default: 50 },
    accuracy: { type: Number, default: 0 },
    level: { type: String, default: "Beginner" },
  },
  { _id: false }
);

const placementTaskSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
    done: { type: Boolean, default: false },
  },
  { _id: false }
);

const placementDailyFocusSchema = new mongoose.Schema(
  {
    date: { type: String, default: "" },
    tasks: { type: [placementTaskSchema], default: [] },
    generatedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const placementApplicationSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    company: { type: String, default: "", trim: true },
    role: { type: String, default: "", trim: true },
    status: {
      type: String,
      enum: ["wishlist", "applied", "interview", "offer", "rejected"],
      default: "wishlist",
    },
    link: { type: String, default: "", trim: true },
    notes: { type: String, default: "", trim: true },
    appliedAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const placementModeSchema = new mongoose.Schema(
  {
    enabled: { type: Boolean, default: false },
    targetRole: { type: String, default: "", trim: true },
    targetCompany: { type: String, default: "", trim: true },
    targetDate: { type: Date, default: null },
    focusAreas: { type: [String], default: [] },
    readinessScore: { type: Number, default: 0 },
    readinessLabel: { type: String, default: "Not Ready" },
    dailyFocus: {
      type: placementDailyFocusSchema,
      default: () => ({ tasks: [] }),
    },
    jobApplications: { type: [placementApplicationSchema], default: [] },
    updatedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const aptitudeBucketSchema = new mongoose.Schema(
  {
    key: { type: String, required: true },
    total: { type: Number, default: 0 },
    correct: { type: Number, default: 0 },
  },
  { _id: false }
);

const aptitudeAttemptSchema = new mongoose.Schema(
  {
    attemptNumber: { type: Number, required: true },
    totalQuestions: { type: Number, default: 0 },
    correctCount: { type: Number, default: 0 },
    wrongCount: { type: Number, default: 0 },
    scorePercent: { type: Number, default: 0 },
    mode: { type: String, default: "fresh" },
    difficultyProfile: { type: String, default: "Default" },
    topicBreakdown: { type: [aptitudeBucketSchema], default: [] },
    difficultyBreakdown: { type: [aptitudeBucketSchema], default: [] },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const aptitudeSchema = new mongoose.Schema(
  {
    lastAttemptNumber: { type: Number, default: 0 },
    history: { type: [aptitudeAttemptSchema], default: [] },
  },
  { _id: false }
);

const adaptiveTopicSchema = new mongoose.Schema(
  {
    topic: { type: String, required: true, trim: true, lowercase: true },
    rating: { type: Number, default: 1200 },
    attempts: { type: Number, default: 0 },
    solved: { type: Number, default: 0 },
    lastUpdatedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const adaptiveProfileSchema = new mongoose.Schema(
  {
    overallRating: { type: Number, default: 1200 },
    kFactor: { type: Number, default: 24 },
    targetLower: { type: Number, default: 0.6 },
    targetUpper: { type: Number, default: 0.75 },
    topics: { type: [adaptiveTopicSchema], default: [] },
    lastUpdatedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      default: "",
      trim: true,
    },

    avatarDataUrl: {
      type: String,
      default: "",
    },

    password: {
      type: String,
      required: true,
    },

    refreshToken: {
      type: String,
      default: "",
    },

    refreshTokenExpires: {
      type: Date,
      default: null,
    },

    refreshTokens: {
      type: [refreshTokenSchema],
      default: [],
    },
    mfaEnabled: {
      type: Boolean,
      default: false,
    },
    mfaSecret: {
      type: String,
      default: "",
    },
    failedLoginAttempts: {
      type: Number,
      default: 0,
    },
    lockUntil: {
      type: Date,
      default: null,
    },
    otp: {
      type: String,
      default: "",
    },
    otpExpiry: {
      type: Date,
      default: null,
    },

    role: {
      type: String,
      enum: ["user", "admin", "mentor"],
      default: "user",
    },

    premium: {
      type: Boolean,
      default: false,
    },

    xp: {
      type: Number,
      default: 0,
    },

    streak: {
      type: Number,
      default: 0,
    },

    loginStreak: {
      type: Number,
      default: 0,
    },

    lastLoginAt: {
      type: Date,
      default: null,
    },

    weeklyGoal: {
      target: { type: Number, default: 5 },
      weekStart: { type: Date, default: null },
    },

    missionClaims: {
      type: [
        new mongoose.Schema(
          {
            date: { type: String, required: true },
            missionId: { type: String, required: true },
            xp: { type: Number, default: 0 },
            claimedAt: { type: Date, default: Date.now },
          },
          { _id: false }
        ),
      ],
      default: [],
    },

    streakSaves: {
      type: Number,
      default: 1,
    },

    lastStreakSaveAt: {
      type: Date,
      default: null,
    },

    problemsAttempted: {
      type: Number,
      default: 0,
    },

    problemsSolved: {
      type: Number,
      default: 0,
    },

    attemptsByProblem: {
      type: [
        new mongoose.Schema(
          {
            slug: { type: String, required: true },
            count: { type: Number, default: 0 },
          },
          { _id: false }
        ),
      ],
      default: [],
    },

    solvedProblems: {
      type: [String],
      default: [],
    },

    skills: {
      type: [skillSchema],
      default: [],
    },

    dailySolved: {
      type: [Number],
      default: () => [0, 0, 0, 0, 0, 0, 0],
    },

    weeklyXp: {
      type: [Number],
      default: () => [0, 0, 0, 0, 0, 0, 0],
    },
    weeklyXpWeekStart: {
      type: Date,
      default: null,
    },
    weeklyXpHistory: {
      type: [
        new mongoose.Schema(
          {
            weekStart: { type: Date, required: true },
            xp: { type: [Number], default: () => [0, 0, 0, 0, 0, 0, 0] },
          },
          { _id: false }
        ),
      ],
      default: [],
    },

    lastSolvedAt: {
      type: Date,
      default: null,
    },

    dailyChallengeStreak: {
      type: Number,
      default: 0,
    },

    lastDailyChallengeAt: {
      type: Date,
      default: null,
    },

    dailyChallengeHistory: {
      type: [
        new mongoose.Schema(
          {
            date: { type: String, required: true },
            slug: { type: String, required: true },
          },
          { _id: false }
        ),
      ],
      default: [],
    },

    planner: {
      type: plannerSchema,
      default: () => ({ days: [] }),
    },

    placementMode: {
      type: placementModeSchema,
      default: () => ({ dailyFocus: { tasks: [] }, jobApplications: [] }),
    },

    courses: {
      type: [
        new mongoose.Schema(
          {
            slug: { type: String, required: true },
            completedLessons: { type: [Number], default: [] },
          },
          { _id: false }
        ),
      ],
      default: [],
    },

    aptitude: {
      type: aptitudeSchema,
      default: () => ({ history: [] }),
    },

    adaptive: {
      type: adaptiveProfileSchema,
      default: () => ({ topics: [] }),
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
