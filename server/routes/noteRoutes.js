import express from "express";
import Note from "../models/Note.js";
import auth from "../middleware/auth.js";
import OpenAI from "openai";

const router = express.Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/* ---------------- GET NOTES ---------------- */
router.get("/", auth, async (req, res) => {
  const notes = await Note.find({ user: req.user.id });
  res.json(notes);
});

/* ---------------- CREATE NOTE ---------------- */
router.post("/", auth, async (req, res) => {
  const note = await Note.create({
    title: req.body.title,
    content: req.body.content,
    user: req.user.id,
  });

  res.json(note);
});

/* ---------------- DELETE NOTE (DAY 5) ---------------- */
router.delete("/:id", auth, async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  if (note.user.toString() !== req.user.id) {
    return res.status(401).json({ message: "Not authorized" });
  }

  await note.deleteOne();
  res.json({ message: "Note deleted" });
});

/* ---------------- AI SUMMARIZE (DAY 5) ---------------- */
router.post("/summarize", auth, async (req, res) => {
  const { content } = req.body;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "Summarize the note clearly" },
        { role: "user", content },
      ],
    });

    res.json({
      summary: completion.choices[0].message.content,
    });
  } catch (error) {
    res.status(500).json({ message: "AI summarization failed" });
  }
});

export default router;
