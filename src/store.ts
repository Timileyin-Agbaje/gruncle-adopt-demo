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

export async function listNotesPage(offset: number, limit: number): Promise<Note[]> {
  const all = await listNotes();
  return all.slice(offset, offset + limit);
}

export async function countNotes(): Promise<number> {
  return notes.size;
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
