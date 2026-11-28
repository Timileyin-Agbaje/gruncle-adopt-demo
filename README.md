# notes-api

A tiny JSON API for notes, written in TypeScript with no framework: just `node:http`.

```sh
npm install
npm run dev        # http://localhost:3000
```

| Method | Path | |
|---|---|---|
| `GET` | `/notes?q=&page=` | list notes, newest first; `q` searches title and body, 20 per page |
| `GET` | `/notes/:id` | one note |
| `POST` | `/notes` | create: `{ "title": "...", "body": "..." }` |
| `DELETE` | `/notes/:id` | delete |

Notes live in memory; restart the server and they're gone.
