# support-desk

Support-desk is a small helpdesk-ticket app being built incrementally (currently Week 1). It has a React web frontend and a Node/Express API, currently backed by in-memory seed data.

## Stack

- Web: React 19 + Vite (`web/`)
- API: Node.js + Express, `cors` middleware (`server/`)
- Data: PostgreSQL 16 via `pg`; migrations with `node-pg-migrate` (`server/migrations/`)

## Commands

API (from `server/`):
- `npm start` — run server (`node src/index.js`, listens on port 4000 by default)
- `npm run dev` — run with `node --watch`

Web (from `web/`):
- `npm run dev` — Vite dev server
- `npm run build` — production build
- `npm run lint` — oxlint
- `npm run preview` — preview built app

Smoke tests (API must be running on :4000):
```
curl -s http://localhost:4000/api/health    # {"status":"ok"}
curl -s http://localhost:4000/api/tickets   # JSON array of 3 seeded tickets
```

## Code conventions

- Every API route returns JSON.
- Errors are returned as `{ "error": "" }` with the correct HTTP status code.
- The client calls relative `/api` paths (e.g. `/api/tickets`), not absolute URLs.
- The client's fetch helper throws on a non-ok response.

## Directory norms

- Routes: `server/src/routes/`
- Data: `server/src/data/`
- Client code: `web/src/` (`api.js` holds fetch helpers, `App.jsx` is the root component)

## Do not

- No database.
- No auth.
- No unmasked dependencies.
- No committing `node_modules` or secrets.
