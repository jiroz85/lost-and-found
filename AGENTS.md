# AGENTS.md — Master Instructions for Humans & AI Assistants

> **IMPORTANT FOR AI ASSISTANTS:**
> When opening this repository in a new workspace or conversation, read this entire file and the linked docs in `/docs` before answering or writing any code. Treat this folder as the **single source of truth**.

---

## 1. Our Dual Mission
1. **Build a REAL, production-minded Lost & Found system** — starting with a clean, solid `v0.1` MVP (reporting lost/found IDs, phones, and documents with strict privacy and anti-fake-claim verification), engineered to scale into `v0.2` (smart matching, auto-blur) and `v0.3` (Telegram bot, Amharic/Afaan Oromo/English localization).
2. **Learn & practice real professional GitHub collaboration** — both developers are beginners at team Git/GitHub workflows. Always guide, enforce, and remind them to use **Issues → Feature Branches → Small Commits → Pull Requests → Peer Code Reviews → Merge**.

---

## 2. Mandatory Reading Order (Before Coding)
Read these files inside this repository in order:
1. [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md) — Product vision, real-world Ethiopian/general context, `v0.1` to `v0.3` architecture, and privacy rules.
2. [TASKS.md](./TASKS.md) — Who owns what (`TODO`, `IN_PROGRESS`, `IN_REVIEW`, `DONE`). **Never build something already claimed by the other developer.**
3. [docs/api-contract.md](./docs/api-contract.md) — Exact REST endpoints, payloads, headers, status codes, and privacy constraints.
4. [docs/database-schema.md](./docs/database-schema.md) — Exact database tables, constraints, and hashing/security requirements.
5. [docs/ui-screens.md](./docs/ui-screens.md) — Exact frontend routes, UI flows, local token storage, and mock-first rule.
6. [docs/GITHUB_WORKFLOW.md](./docs/GITHUB_WORKFLOW.md) — Step-by-step Git & GitHub workflow for beginners.

---

## 3. Team & Tech Stack *(Confirm & Fill via Issue #1)*
* **Developer 1 (Repo Owner):** `@jiroz85` — Role: `TBD (Backend or Frontend)`
* **Developer 2 (Collaborator):** `@TBD` — Role: `TBD (Backend or Frontend)`
* **Backend Stack (`/backend`):** `TBD` *(Recommended `v0.1` default: Node.js + Express + SQLite, OR Python + FastAPI + SQLite)*
* **Frontend Stack (`/frontend`):** `TBD` *(Recommended `v0.1` default: React + Vite + Tailwind CSS)*

### AI Onboarding Rule (If Stack/Roles Are Still `TBD`)
If the user opens this folder and starts asking to code while `Backend Stack`, `Frontend Stack`, or developer roles are still `TBD`:
1. Ask them to confirm **who owns `/backend` vs `/frontend`** and **which stack** they picked.
2. Help them fill in `AGENTS.md` and `TASKS.md` on a branch (`docs/lock-stack-and-roles`) and open a PR—never skip Issue #1.

---

## 4. Strict Non-Duplication & Ownership Rules
1. **Check `TASKS.md` and GitHub Issues first.** Never write or generate code for a task that is `IN_PROGRESS`, `IN_REVIEW`, or `DONE` by the other teammate.
2. **Stay strictly inside your lane:**
   * **Backend Owner** only creates/edits application code inside `/backend`.
   * **Frontend Owner** only creates/edits application code inside `/frontend`.
   * **Shared files** (`AGENTS.md`, `PROJECT_OVERVIEW.md`, `TASKS.md`, `README.md`, `/docs/*`, `.gitignore`) must only be changed intentionally and approved by **both** teammates via Pull Request.
3. **Never drift from `docs/api-contract.md`.** Backend and Frontend must use the exact field names, routes, and status codes documented there. If a change is truly needed, update `docs/api-contract.md` in a PR first so both AIs and humans stay synced.
4. **Never block each other.** Frontend builds and tests against local mock data matching `docs/api-contract.md` while Backend is being built.

---

## 5. Non-Negotiable Privacy & Security Rules
1. **Zero Public PII:** Public responses (`GET /api/items`, `GET /api/items/:id`) must **never** include `secret_answer`, `secret_answer_hash`, `contact_info`, `finder_contact`, or `manage_token_hash`.
2. **Both Flows Must Be Safe:**
   * **`found` items:** Require a `secret_question` + `secret_answer`. Contact info unlocks **only** after the claimant answers correctly (normalized `trim().toLowerCase()`, max **3 failed tries** per `(item_id, claimant_identifier)`).
   * **`lost` items:** Finders submit a private report (`POST /api/items/:id/found-reports`). Only the original poster holding the `manage_token` can read those reports (`GET /api/items/:id/found-reports`).
3. **Protected Resolution:** Only someone with a valid `manage_token` (`X-Manage-Token` header) can mark an item `resolved` (`PATCH /api/items/:id/resolve`).
4. **No Secrets in Git:** Never commit `.env`, API keys, or local `.sqlite`/`.db` files.

---

## 6. AI Coaching Rules for GitHub Collaboration
When the user works inside this workspace:
* Always ask or verify which **GitHub Issue & feature branch** they are currently on before modifying code.
* Remind them to create a branch off updated `main` (`git checkout main` → `git pull origin main` → `git checkout -b feat/...`) and **never commit directly to `main`**.
* Keep changes **small and scoped to one Issue** so PRs are easy for their friend to read and review.
* When they finish a task, provide the exact commit message, push command, and PR checklist (`Closes #<id>`).
