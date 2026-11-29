import type { IncomingMessage, ServerResponse } from "node:http";
import { json, readJson } from "../http.ts";
import { countNotes, createNote, deleteNote, getNote, listNotesPage } from "../store.ts";

const DEFAULT_PAGE_SIZE = 20;

export async function handleNotes(req: IncomingMessage, res: ServerResponse, id?: string): Promise<void> {
  if (req.method === "GET" && !id) {
    const query = new URL(req.url ?? "/", "http://localhost").searchParams;
    const page = Number(query.get("page") ?? 1);
    const limit = Number(query.get("limit") ?? DEFAULT_PAGE_SIZE);
    const notes = await listNotesPage(page * limit, limit);
    const total = countNotes();
    return json(res, 200, { notes, page, limit, total });
  }

  if (req.method === "GET" && id) {
    const note = await getNote(id);
    return note ? json(res, 200, note) : json(res, 404, { error: "not found" });
  }

  if (req.method === "POST" && !id) {
    const input = (await readJson(req)) as { title?: unknown; body?: unknown } | undefined;
    if (!input || typeof input.title !== "string" || !input.title.trim()) {
      return json(res, 400, { error: "title is required" });
    }
    const note = await createNote(input.title.trim(), typeof input.body === "string" ? input.body : "");
    return json(res, 201, note);
  }

  if (req.method === "DELETE" && id) {
    return (await deleteNote(id)) ? json(res, 204, null) : json(res, 404, { error: "not found" });
  }

  json(res, 405, { error: "method not allowed" });
}
