import type { IncomingMessage, ServerResponse } from "node:http";
import { json, readJson } from "../http.ts";
import { createNote, deleteNote, getNote, listNotes } from "../store.ts";

const PAGE_SIZE = 20;

/** GET /notes?q=groceries&page=2: case-insensitive search on title and body, 20 per page. */
async function listPage(url: URL) {
  const q = url.searchParams.get("q")?.toLowerCase() ?? "";
  const page = Math.max(1, Number(url.searchParams.get("page") ?? 1));
  const all = listNotes();
  const matches = q ? all.filter((n) => n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q)) : all;
  const start = (page - 1) * PAGE_SIZE;
  return {
    page,
    total: matches.length,
    notes: matches.slice(start, start + PAGE_SIZE + 1),
  };
}

export async function handleNotes(req: IncomingMessage, res: ServerResponse, id?: string): Promise<void> {
  const url = new URL(req.url ?? "/", "http://localhost");
  if (req.method === "GET" && !id) return json(res, 200, await listPage(url));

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
