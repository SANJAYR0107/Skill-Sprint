import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    userName: { type: String, default: "" },
    problemSlug: { type: String, required: true },
    text: { type: String, required: true },
    status: {
      type: String,
      enum: ["visible", "flagged"],
      default: "visible",
    },
  },
  { timestamps: true }
);

const Comment = mongoose.model("Comment", commentSchema);

export default Comment;
