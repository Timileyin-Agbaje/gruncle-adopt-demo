export interface Note {
  id: string;
  title: string;
  body: string;
  createdAt: string;
}

const notes = new Map<string, Note>();

export async function listNotes(): Promise<Note[]> {
  return [...notes.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getNote(id: string): Promise<Note | undefined> {
  return notes.get(id);
}

export async function createNote(title: string, body: string): Promise<Note> {
  const note = { id: crypto.randomUUID(), title, body, createdAt: new Date().toISOString() };
  notes.set(note.id, note);
  return note;
}

export async function deleteNote(id: string): Promise<boolean> {
  return notes.delete(id);
}
