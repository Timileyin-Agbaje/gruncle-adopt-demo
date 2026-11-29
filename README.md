# notes-api

A tiny JSON API for notes, written in TypeScript with no framework: just `node:http`.

```sh
npm install
npm run dev        # http://localhost:3000
```

| Method | Path | |
|---|---|---|
| `GET` | `/notes` | list notes, newest first, one page at a time: `?page=1&limit=20` |
| `GET` | `/notes/:id` | one note |
| `POST` | `/notes` | create: `{ "title": "...", "body": "..." }` |
| `DELETE` | `/notes/:id` | delete |

`GET /notes` returns `{ "notes": [...], "page": 1, "limit": 20, "total": 42 }`, so clients can
render page links from `total`.

Notes live in memory; restart the server and they're gone.
