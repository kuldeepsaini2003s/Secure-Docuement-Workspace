# Secure Document Workspace

Upload, manage and share documents based on user role and per-document
permissions. Built with React, Express, TypeScript and MongoDB.

## Stack

- `server/` — Express + TypeScript API, MongoDB (Mongoose)
- `client/` — React + Vite + Tailwind
- Files are stored on local disk, all access checks happen on the server.

## Setup

Needs Node 20+ and MongoDB running on `localhost:27017`.

Backend:

```bash
cd server
pnpm install
cp .env.example .env        # set AUTH_JWT_SECRET
pnpm run seed               # creates the demo users
pnpm dev                    # http://localhost:4000
```

Frontend (new terminal):

```bash
cd client
pnpm install
pnpm dev                    # http://localhost:5173
```

### Docker

Runs mongo, server, seed and client together:

```bash
docker compose up --build
```

## Demo accounts

Password for all four is `password123`.

| Email              | Role   |
| ------------------ | ------ |
| alice@gmail.com    | admin  |
| bob@gmail.com      | editor |
| charlie@gmail.com  | editor |
| david@gmail.com    | viewer |

## Scripts (server)

| Command              | What it does                     |
| -------------------- | -------------------------------- |
| `pnpm dev`           | start the api                    |
| `pnpm run seed`      | create/reset demo users          |
| `pnpm run purge:trash` | delete trash older than 7 days |
| `pnpm test`          | run tests                        |
| `pnpm run typecheck` | type check                       |

## Roles

- **Admin** — full access to everything.
- **Editor** — uploads and manages their own documents, can share view access.
- **Viewer** — only sees documents shared with them, no download, no changes.

Roles and permissions are checked live on every request, so a role change takes
effect immediately.

## Notes

- Files: PDF, CSV, TXT, up to 5 MB.
- Deleting moves a document to trash; owner/admin can restore or delete it for
  good; trash is cleared after 7 days.
- Share links are view-only and expire; opening an expired link shows a clear
  message.
- Groups (brief 5.4) and the refresh-token flow were left out on purpose. See
  DECISIONS.md.
