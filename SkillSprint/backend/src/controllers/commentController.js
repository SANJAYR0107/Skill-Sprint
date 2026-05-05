import Comment from "../models/Comment.js";
import User from "../models/User.js";

const bannedWords = ["spam", "scam", "abuse"];

const isFlagged = (text) => {
  const lower = text.toLowerCase();
  return bannedWords.some((word) => lower.includes(word));
};

export const listComments = async (req, res) => {
  try {
    const { slug } = req.params;
    const comments = await Comment.find({ problemSlug: slug, status: "visible" })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
    return res.json({ comments });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const createComment = async (req, res) => {
  try {
    const { slug } = req.params;
    const { text } = req.body || {};
    if (!text || !text.trim()) {
      return res.status(400).json({ error: "Comment text is required" });
    }
    const user = await User.findById(req.user?.id).lean();
    if (!user) return res.status(404).json({ error: "User not found" });

    const flagged = isFlagged(text);
    const comment = await Comment.create({
      userId: user._id,
      userName: user.name,
      problemSlug: slug,
      text: text.trim(),
      status: flagged ? "flagged" : "visible",
    });

    return res.json({ comment, flagged });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const flagComment = async (req, res) => {
  try {
    const { id } = req.params;
    const comment = await Comment.findById(id);
    if (!comment) return res.status(404).json({ error: "Comment not found" });
    comment.status = "flagged";
    await comment.save();
    return res.json({ ok: true });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
