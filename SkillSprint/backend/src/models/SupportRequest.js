import mongoose from "mongoose";

const supportRequestSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    name: { type: String, default: "" },
    email: { type: String, default: "" },
    type: {
      type: String,
      enum: ["contact", "bug", "feature"],
      default: "contact",
    },
    title: { type: String, default: "" },
    message: { type: String, required: true },
    meta: { type: Object, default: {} },
  },
  { timestamps: true }
);

supportRequestSchema.index({ userId: 1, createdAt: -1 });
supportRequestSchema.index({ type: 1, createdAt: -1 });

const SupportRequest = mongoose.model("SupportRequest", supportRequestSchema);

export default SupportRequest;
