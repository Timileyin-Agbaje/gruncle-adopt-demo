import type { IncomingMessage, ServerResponse } from "node:http";
import { json, readJson } from "../http.ts";
import { createNote, deleteNote, getNote, listNotes } from "../store.ts";

export async function handleNotes(req: IncomingMessage, res: ServerResponse, id?: string): Promise<void> {
  if (req.method === "GET" && !id) return json(res, 200, await listNotes());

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
