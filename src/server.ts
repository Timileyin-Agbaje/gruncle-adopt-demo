import { createServer } from "node:http";
import { json } from "./http.ts";
import { handleNotes } from "./routes/notes.ts";

const PORT = Number(process.env.PORT ?? 3000);

const server = createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const [, resource, id] = url.pathname.split("/");
  if (resource === "notes") {
    handleNotes(req, res, id || undefined).catch((err) => {
      console.error(err);
      json(res, 500, { error: "internal error" });
    });
    return;
  }
  if (url.pathname === "/health") return json(res, 200, { ok: true });
  json(res, 404, { error: "not found" });
});

server.listen(PORT, () => console.log(`notes-api on :${PORT}`));
