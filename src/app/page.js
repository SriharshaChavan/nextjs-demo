"use client";

import { useMemo, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const emptyNote = {
  title: "",
  details: "",
};

export default function HomePage() {
  const [notes, setNotes] = useLocalStorage("demo-notes", [
    {
      id: 1,
      title: "Start the demo app",
      details:
        "Add, edit, and remove notes with a simple CRUD workflow built in Next.js.",
    },
  ]);
  const [noteForm, setNoteForm] = useState(emptyNote);
  const [editingId, setEditingId] = useState(null);

  const sortedNotes = useMemo(
    () => [...notes].sort((a, b) => b.id - a.id),
    [notes]
  );

  const actionLabel = editingId ? "Update note" : "Add note";

  function resetForm() {
    setNoteForm(emptyNote);
    setEditingId(null);
  }

  function handleInputChange(event) {
    const { name, value } = event.target;
    setNoteForm((current) => ({ ...current, [name]: value }));
  }

  function handleSave(event) {
    event.preventDefault();

    if (!noteForm.title.trim() || !noteForm.details.trim()) {
      return;
    }

    if (editingId) {
      setNotes((current) =>
        current.map((note) =>
          note.id === editingId ? { ...note, ...noteForm } : note
        )
      );
    } else {
      const nextId = notes.length
        ? Math.max(...notes.map((item) => item.id)) + 1
        : 1;
      setNotes((current) => [
        {
          id: nextId,
          title: noteForm.title.trim(),
          details: noteForm.details.trim(),
        },
        ...current,
      ]);
    }

    resetForm();
  }

  function handleEdit(note) {
    setNoteForm({ title: note.title, details: note.details });
    setEditingId(note.id);
  }

  function handleDelete(id) {
    setNotes((current) => current.filter((note) => note.id !== id));
    if (editingId === id) {
      resetForm();
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <section className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
          <p className="text-sm uppercase tracking-[0.24em] text-sky-600">
            Next.js demo
          </p>
          <h1 className="mt-4 text-4xl font-semibold text-slate-900">Notes CRUD sample</h1>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Use the form below to create, update, and delete notes. The app saves your data locally.
          </p>
        </section>

        <section className="grid gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
          <form
            onSubmit={handleSave}
            className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
          >
            <div className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Note title
                </label>
                <input
                  name="title"
                  value={noteForm.title}
                  onChange={handleInputChange}
                  placeholder="Write a short title"
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Details
                </label>
                <textarea
                  name="details"
                  value={noteForm.details}
                  onChange={handleInputChange}
                  rows="6"
                  placeholder="Describe the note"
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
                >
                  {actionLabel}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  Clear
                </button>
              </div>
            </div>
          </form>

          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">Saved notes</p>
                  <p className="mt-1 text-3xl font-semibold text-slate-900">
                    {notes.length} {notes.length === 1 ? "note" : "notes"}
                  </p>
                </div>
              </div>

              {notes.length === 0 ? (
                <p className="mt-8 text-slate-600">
                  Start by adding a note. The list will update immediately.
                </p>
              ) : (
                <ul className="mt-8 space-y-4">
                  {sortedNotes.map((note) => (
                    <li
                      key={note.id}
                      className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                          <h2 className="text-xl font-semibold text-slate-900">
                            {note.title}
                          </h2>
                          <p className="mt-2 text-slate-600">{note.details}</p>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2 sm:mt-0">
                          <button
                            type="button"
                            onClick={() => handleEdit(note)}
                            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-100"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(note.id)}
                            className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
