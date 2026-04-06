import { configureStore } from "@reduxjs/toolkit";
import notesReducer from "./notesSlice";

const LOCAL_STORAGE_KEY = "demo-notes";

const store = configureStore({
  reducer: {
    notes: notesReducer,
  },
});

store.subscribe(() => {
  if (typeof window === "undefined") return;

  try {
    const state = store.getState();
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state.notes.notes));
  } catch (error) {
    console.error("Failed to persist notes to localStorage:", error);
  }
});

export default store;
