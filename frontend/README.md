# Frontend (`/frontend`) — Owner Playbook

* **Owner:** `@Mil-ko`
* **Stack:** `React + Vite + Tailwind CSS`
* **Scope:** Application code inside `/frontend` **only** (never edit `/backend`).
* **Specs to follow strictly:** [docs/ui-screens.md](../docs/ui-screens.md) and [docs/api-contract.md](../docs/api-contract.md).

---

## Development Rule: Mock First, Zero Blocking
* During Issues `#5`–`#7`, use local mock data matching the exact JSON shapes in [docs/api-contract.md](../docs/api-contract.md).
* Abstract API calls behind one client module using `VITE_API_URL` (or `NEXT_PUBLIC_API_URL`) so switching to the live `/backend` in Issue `#8` needs no UI rewrites.

---

## Your `v0.1` Deliverables (One Branch & PR Per Issue)

### Issue `#5` — Branch: `feat/frontend-feed-search`
* Initialize frontend app + router + responsive layout and top Navbar (**"Post Item"** CTA linking to `/post`).
* Build **Public Feed & Search (`/`)** powered by mock `Item` data:
  * Tabs/pills: `All` | `Lost` | `Found`
  * Category filter: `All` | `ID` | `Phone` | `Document` | `Wallet` | `Other`
  * Search input (`q`) matching `title`, `description`, `area` + toggle for `Resolved` items (default `open` only).
  * Item cards showing `LOST`/`FOUND` badge, category, masked `title`, `area`, `event_date`, `description` preview, and verification badge; clicking opens `/items/:id`.

### Issue `#6` — Branch: `feat/post-item-form`
* Build **Post Lost / Found (`/post`)**:
  * Toggle between `I Lost Something` (`lost`) and `I Found Something` (`found`).
  * Inputs: `category`, `title` (with privacy masking tip), `area`, `event_date`, `description`, `contact_info`.
  * Show `secret_question` and `secret_answer` inputs **only** when `type === "found"`.
  * On submit (`201`): save `{ itemId, manageToken }` in `localStorage` under `lost_and_found_tokens`, display the backup `manage_token` clearly, and link to `/items/:id`.

### Issue `#7` — Branch: `feat/item-detail-claim-panel`
* Build **Item Detail (`/items/:id`)**:
  * **For `found` + `open`:** Display `secret_question` + Claim form (`claimant_identifier`, `answer`) handling `200` (reveal `contact_info` + safe meetup tip), `403` (show `attempts_left`), and `429` (lockout UI).
  * **For `lost` + `open`:** Display **"I Found This Item"** form (`finder_contact`, `message`) showing confirmation on submit.
  * **Poster Management Panel:** Auto-read `manage_token` from `localStorage` (plus manual code input fallback) to unlock **"View Finder Reports"** (on `lost` items) and **"Mark as Returned / Resolved"** (updates status to `RESOLVED`).

---

## Mandatory UI & PR Checklist (Before Every PR)
* [ ] All fields, enums, status codes, and headers (`X-Manage-Token`) match [docs/api-contract.md](../docs/api-contract.md).
* [ ] Never render private fields or mock secrets in public cards/feeds.
* [ ] Tested locally with zero console errors; no `node_modules/` or `.env` committed.
