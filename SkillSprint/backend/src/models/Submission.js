import mongoose from "mongoose";

const resultSchema = new mongoose.Schema(
  {
    input: { type: String, default: "" },
    expected: { type: String, default: "" },
    output: { type: String, default: "" },
    passed: { type: Boolean, default: false },
    error: { type: String, default: "" },
  },
  { _id: false }
);

const mistakeAnalysisSchema = new mongoose.Schema(
  {
    mistakeType: { type: String, default: "" },
    rootCause: { type: String, default: "" },
    correctedApproach: { type: [String], default: [] },
    similarPracticeQuestions: { type: [String], default: [] },
    avoidChecklist: { type: [String], default: [] },
    mode: { type: String, enum: ["normal", "strict"], default: "normal" },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const submissionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    problemSlug: { type: String, required: true },
    problemTitle: { type: String, required: true },
    language: { type: String, required: true },
    source: { type: String, default: "" },
    skill: { type: String, default: "DSA" },
    difficulty: { type: String, default: "Easy" },
    type: { type: String, enum: ["run", "submit"], default: "run" },
    status: {
      type: String,
      enum: ["queued", "running", "passed", "failed", "error"],
      default: "queued",
    },
    statsApplied: { type: Boolean, default: false },
    passedCount: { type: Number, default: 0 },
    totalCount: { type: Number, default: 0 },
    elapsedSeconds: { type: Number, default: 0 },
    judgeQueueMs: { type: Number, default: 0 },
    judgeJobId: { type: String, default: "" },
    error: { type: String, default: "" },
    results: { type: [resultSchema], default: [] },
    mistakeAnalyses: { type: [mistakeAnalysisSchema], default: [] },
    scoreTotal: { type: Number, default: 0 },
    scoreBand: { type: String, default: "needs_work" },
    scoreModelVersion: { type: String, default: "v1" },
    scoreBreakdown: {
      accuracy: { type: Number, default: 0 },
      efficiency: { type: Number, default: 0 },
      timeDiscipline: { type: Number, default: 0 },
      difficultyWeight: { type: Number, default: 0 },
      consistency: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

submissionSchema.index({ userId: 1, createdAt: -1 });
submissionSchema.index({ userId: 1, type: 1, status: 1, createdAt: -1 });
submissionSchema.index({ userId: 1, problemSlug: 1 });
submissionSchema.index({ userId: 1, judgeJobId: 1 });

const Submission = mongoose.model("Submission", submissionSchema);

export default Submission;
