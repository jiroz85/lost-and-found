# Backend (`/backend`) — Owner Playbook

* **Owner:** `@jiroz85`
* **Stack:** `Node.js + Express + SQLite`
* **Scope:** Application code inside `/backend` **only** (never edit `/frontend`).
* **Specs to follow strictly:** [docs/api-contract.md](../docs/api-contract.md) and [docs/database-schema.md](../docs/database-schema.md).

---

## Your `v0.1` Deliverables (One Branch & PR Per Issue)

### Issue `#2` — Branch: `feat/backend-setup-db`
* Initialize backend project + `.env.example` (never commit `.env` or `*.db` / `*.sqlite`).
* Configure CORS for local frontend dev and JSON body parsing.
* Implement `GET /api/health` → `200 OK` `{ "status": "ok" }`.
* Create database schema initialization for `items`, `claims` (`UNIQUE(item_id, claimant_identifier)`), and `found_reports` per [docs/database-schema.md](../docs/database-schema.md).

### Issue `#3` — Branch: `feat/items-crud-endpoints`
* `POST /api/items`:
  * Validate required fields (`type`, `category`, `title` ≥ 3 chars, `description` ≥ 5 chars, `area`, `event_date`, `contact_info`).
  * For `found`: require non-empty `secret_question` and `secret_answer`; normalize (`trim().toLowerCase()`) and hash before storing (`secret_answer_hash`).
  * For `lost`: store `secret_question` and `secret_answer_hash` as `NULL`.
  * Generate `manage_token`, store SHA-256 `manage_token_hash`, and return `manage_token` **once** in `201` `{ item, manage_token }`.
* `GET /api/items`: filter by `type`, `category`, `status` (default `"open"`), and case-insensitive `q` (`title`, `description`, `area`), sorted newest first.
* `GET /api/items/:id`: return public `Item` or `404` `{ "error": "Item not found" }`.

### Issue `#4` — Branch: `feat/claim-reports-resolve`
* `POST /api/items/:id/claim` (`found` items only; `400` if `lost`, `409` if `resolved`):
  * Normalize `claimant_identifier` & `answer` (`trim().toLowerCase()`).
  * Enforce max **3 failed attempts** per `(item_id, claimant_identifier)`: `200` reveals `contact_info`, `403` returns `attempts_left`, `429` locks further tries.
* `POST /api/items/:id/found-reports` (`lost` items only; `400` if `found`, `409` if `resolved`) → `201` `{ id, message }`.
* `GET /api/items/:id/found-reports` → require valid `X-Manage-Token` header (`401`/`403` otherwise).
* `PATCH /api/items/:id/resolve` → require valid `X-Manage-Token`, update `status` to `"resolved"`, return updated public `Item`.

---

## Mandatory Security Checklist (Before Every PR)
* [ ] Explicit public DTO / column selector on every public response (never `SELECT *` straight to JSON).
* [ ] Public routes never return `secret_answer`, `secret_answer_hash`, `contact_info`, `finder_contact`, `manage_token`, or `manage_token_hash`.
* [ ] Secrets (`secret_answer`, `manage_token`) are hashed in DB and `.env` / DB files are ignored by `.gitignore`.
