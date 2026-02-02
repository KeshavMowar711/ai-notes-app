import API from "../api/axios";

// Get all notes
export const getNotes = async () => {
  const response = await API.get("/notes");
  return response.data;
};

// Create a note
export const createNote = async (noteData) => {
  const response = await API.post("/notes", noteData);
  return response.data;
};

// ✅ DELETE NOTE (DAY 5)
export const deleteNote = async (id) => {
  const response = await API.delete(`/notes/${id}`);
  return response.data;
};
