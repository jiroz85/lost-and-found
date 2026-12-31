# TASKS.md — Ownership & Progress Tracker (`v0.1` MVP)

> **Golden Rule:** Check this file AND GitHub Issues before starting any task. Never build a task owned by your teammate or marked `IN_PROGRESS` / `IN_REVIEW` / `DONE`.

---

## Team Roles *(Update in Issue #1)*
| Role | GitHub Username | Owned Folder |
| :--- | :--- | :--- |
| **Backend Owner** | `@TBD` | `/backend` |
| **Frontend Owner** | `@TBD` | `/frontend` |

---

## `v0.1` Issue & Task Board

| Issue | Task | Spec Reference | Owner | Folder | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `#1` | Lock tech stack & GitHub usernames in `AGENTS.md` and `TASKS.md` | `AGENTS.md` | Both | Shared | `TODO` |
| `#2` | Setup backend server, CORS, `GET /api/health`, and DB tables (`items`, `claims`, `found_reports`) | `docs/database-schema.md` | Backend | `/backend` | `TODO` |
| `#3` | Build `POST /api/items`, `GET /api/items`, `GET /api/items/:id` (strictly hide private fields, return `manage_token` once on create) | `docs/api-contract.md` | Backend | `/backend` | `TODO` |
| `#4` | Build `POST /api/items/:id/claim` (3-try limit), `POST`/`GET /api/items/:id/found-reports`, and `PATCH /api/items/:id/resolve` | `docs/api-contract.md` | Backend | `/backend` | `TODO` |
| `#5` | Setup frontend app, navigation, and Public Feed & Search page (`/`) using mock data matching `api-contract.md` | `docs/ui-screens.md` | Frontend | `/frontend` | `TODO` |
| `#6` | Build Post Lost / Found page (`/post`) with privacy masking hints, secret question/answer (for Found), and `manage_token` storage | `docs/ui-screens.md` | Frontend | `/frontend` | `TODO` |
| `#7` | Build Item Detail page (`/items/:id`): Claim verification flow (for Found), "I Found This" flow (for Lost), and Poster Management panel | `docs/ui-screens.md` | Frontend | `/frontend` | `TODO` |
| `#8` | Replace frontend mocks with live `/backend` API, run full end-to-end tests together, and tag `v0.1.0` Release | `PROJECT_OVERVIEW.md` | Both | Shared | `TODO` |

---

## Status Meanings
* `TODO` — Open and available to claim
* `IN_PROGRESS` — Developer created a branch (`feat/...`) and is actively coding — **do not duplicate**
* `IN_REVIEW` — Pull Request is open on GitHub waiting for teammate review
* `DONE` — Reviewed, approved, and merged into `main`
