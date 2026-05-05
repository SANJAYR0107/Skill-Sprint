import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    problemSlug: { type: String, required: true },
    content: { type: String, default: "" },
  },
  { timestamps: true }
);

noteSchema.index({ userId: 1, problemSlug: 1 }, { unique: true });

const Note = mongoose.model("Note", noteSchema);

export default Note;
