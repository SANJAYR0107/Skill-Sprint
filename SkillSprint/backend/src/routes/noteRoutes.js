import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import Note from "../models/Note.js";

const router = express.Router();

router.get("/:slug", authMiddleware, async (req, res) => {
  try {
    const { slug } = req.params;
    const note = await Note.findOne({ userId: req.user?.id, problemSlug: slug }).lean();
    return res.json({ note: note || null });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.put("/:slug", authMiddleware, async (req, res) => {
  try {
    const { slug } = req.params;
    const { content = "" } = req.body || {};

    const note = await Note.findOneAndUpdate(
      { userId: req.user?.id, problemSlug: slug },
      { content: String(content || "") },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();

    return res.json({ note });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

export default router;
