const LOCAL_STORAGE_KEY = "demo-notes";

const defaultNotes = [
  {
    id: 1,
    title: "Start the demo app",
    details:
      "Add, edit, and remove notes with a simple CRUD workflow built in Next.js.",
  },
];

function loadInitialNotes() {
  if (typeof window === "undefined") {
    return defaultNotes;
  }

  try {
    const saved = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    return saved ? JSON.parse(saved) : defaultNotes;
  } catch (error) {
    console.error("Failed to load notes from localStorage:", error);
    return defaultNotes;
  }
}

import { createSlice } from "@reduxjs/toolkit";

const notesSlice = createSlice({
  name: "notes",
  initialState: { notes: loadInitialNotes() },
  reducers: {
    addNote(state, action) {
      state.notes.unshift(action.payload);
    },
    updateNote(state, action) {
      const updatedNote = action.payload;
      const index = state.notes.findIndex((note) => note.id === updatedNote.id);
      if (index >= 0) {
        state.notes[index] = updatedNote;
      }
    },
    deleteNote(state, action) {
      state.notes = state.notes.filter((note) => note.id !== action.payload);
    },
  },
});

export const { addNote, updateNote, deleteNote } = notesSlice.actions;
export default notesSlice.reducer;
