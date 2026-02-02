import Note from "../models/Note.js";

// ✅ CREATE NOTE
export const createNote = async (req, res) => {
  try {
    const { text } = req.body; // Matches 'text' from your React state

    if (!text) {
      return res.status(400).json({ message: "Note content cannot be empty" });
    }

    const note = await Note.create({
      user: req.user._id, // Provided by your auth middleware
      content: text,      // Saving it as 'content' in MongoDB
    });

    res.status(201).json(note);
  } catch (error) {
    console.error("Save Error:", error.message);
    res.status(500).json({ message: "Server Error: " + error.message });
  }
};

// ✅ GET ALL NOTES
export const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ DELETE NOTE
export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) return res.status(404).json({ message: "Note not found" });

    // Security check: only the owner can delete
    if (note.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await note.deleteOne();
    res.json({ message: "Note removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};