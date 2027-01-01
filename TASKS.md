# TASKS.md — Ownership, Workflow & Progress Board (`v0.1` MVP)

> **Golden Rule:** Check this file AND GitHub Issues before starting any task. Never touch your teammate's folder or duplicate a task marked `IN_PROGRESS`, `IN_REVIEW`, or `DONE`.

---

## 1. Team Roles & Strict Lanes

| Role | GitHub User | Owned Folder | Reviews PRs For |
| :--- | :--- | :--- | :--- |
| **Backend Owner** | `@jiroz85` | `/backend` | `/frontend` PRs (`#5`–`#7`) |
| **Frontend Owner** | `@Mil-ko` | `/frontend` | `/backend` PRs (`#2`–`#4`) |

### What Each Person Updates (Zero-Conflict Rule)
* **Backend Owner (`@jiroz85`)** only creates/edits code inside `/backend` (Issues `#2`, `#3`, `#4`). See [backend/README.md](./backend/README.md).
* **Frontend Owner (`@Mil-ko`)** only creates/edits code inside `/frontend` (Issues `#5`, `#6`, `#7`). See [frontend/README.md](./frontend/README.md).
* **Shared files** (`AGENTS.md`, `TASKS.md`, `/docs/*`, `README.md`, `.gitignore`) are only edited on shared Issues (`#1`, `#8`) or contract-change PRs approved by **both**.
* **Status tracking:** Assign yourself on the **GitHub Issue** when starting (avoids `TASKS.md` merge conflicts across parallel branches); update `TASKS.md` in your PR or after milestone sync.

---

## 2. Step-by-Step Execution Order (How We Work)

```text
Phase 0 (Day 1):  Setup repo, collaborator, branch protection, Issues #1–#8
Phase 1 (Issue #1): Lock teammate username & tech stacks via PR #1 ──► Merge to main
Phase 2 (Parallel — both work at the SAME time without blocking):
   ├── Backend (@jiroz85):  #2 ──PR──► #3 ──PR──► #4
   └── Frontend (@Mil-ko):  #5 ──PR──► #6 ──PR──► #7  (uses mock data)
Phase 3 (Issue #8): Connect Frontend to live Backend, test E2E, tag v0.1.0
```

---

## 3. `v0.1` Issue & Task Board

| Issue | Task | Spec | Owner | Branch Name | Reviewer | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `#1` | Lock tech stack & GitHub usernames in `AGENTS.md` and `TASKS.md` | `AGENTS.md` | Both | `docs/lock-stack-and-roles` | `@Mil-ko` | `DONE` |
| `#2` | Setup server, CORS, `GET /api/health`, and DB tables (`items`, `claims`, `found_reports`) | `docs/database-schema.md` | `@jiroz85` | `feat/backend-setup-db` | `@Mil-ko` | `TODO` |
| `#3` | Build `POST /api/items`, `GET /api/items`, `GET /api/items/:id` (hide private fields, return `manage_token` once) | `docs/api-contract.md` | `@jiroz85` | `feat/items-crud-endpoints` | `@Mil-ko` | `TODO` |
| `#4` | Build `POST /api/items/:id/claim`, `POST`/`GET /api/items/:id/found-reports`, `PATCH /api/items/:id/resolve` | `docs/api-contract.md` | `@jiroz85` | `feat/claim-reports-resolve` | `@Mil-ko` | `TODO` |
| `#5` | Setup frontend app, navbar, and Public Feed & Search (`/`) using mock data | `docs/ui-screens.md` | `@Mil-ko` | `feat/frontend-feed-search` | `@jiroz85` | `TODO` |
| `#6` | Build Post Lost / Found page (`/post`) with privacy tips, secret Q&A, and `localStorage` token save | `docs/ui-screens.md` | `@Mil-ko` | `feat/post-item-form` | `@jiroz85` | `TODO` |
| `#7` | Build Item Detail (`/items/:id`): Claim form (`found`), Found-Report form (`lost`), Poster panel | `docs/ui-screens.md` | `@Mil-ko` | `feat/item-detail-claim-panel` | `@jiroz85` | `TODO` |
| `#8` | Replace mocks with live `/backend` API, test full E2E flow together, tag `v0.1.0` | `PROJECT_OVERVIEW.md` | Both | `feat/e2e-integration-v01` | Both | `TODO` |

---

## Status Legend
* `TODO` — Open on GitHub Issues, ready to claim
* `IN_PROGRESS` — Branch created and developer is actively coding — **do not duplicate**
* `IN_REVIEW` — PR open on GitHub awaiting teammate review
* `DONE` — Reviewed, approved, and merged into `main`
