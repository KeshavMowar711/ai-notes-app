import { useEffect, useState, useCallback } from "react";
import { getNotes, createNote, deleteNote } from "./notesService"; 
import { useNavigate } from "react-router-dom";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchNotes = useCallback(async () => {
    try {
      const res = await getNotes();
      setNotes(res.data || []);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/");
      }
    }
  }, [navigate]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    try {
      await createNote({ text });
      setText(""); 
      await fetchNotes(); 
    } catch (err) {
      alert("Failed to save note. Ensure backend server is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (err) {
      alert("Could not delete note.");
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "50px auto", padding: "20px", border: "1px solid #eee" }}>
      <h2>My Notes</h2>
      <form onSubmit={submitHandler} style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          style={{ flex: 1, padding: "8px" }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="New note..."
        />
        <button disabled={loading} type="submit">{loading ? "..." : "Add"}</button>
      </form>

      <div>
        {notes.map((note) => (
          <div key={note._id} style={{ padding: "10px", borderBottom: "1px solid #ddd", display: "flex", justifyContent: "space-between" }}>
            <p>{note.content || note.text}</p>
            <button onClick={() => handleDelete(note._id)} style={{ color: "red", cursor: "pointer" }}>✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}