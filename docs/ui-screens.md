# Frontend UI Screens & UX Spec (`v0.1` MVP)

Build `/frontend` strictly against this spec and [api-contract.md](./api-contract.md).

---

## 1. Mock-First Development Rule
* Create a local mock dataset (e.g., `src/mocks/items.js` or `items.ts`) matching the exact JSON shapes in `docs/api-contract.md`.
* Use an environment flag (`VITE_API_URL` or `NEXT_PUBLIC_API_URL`) so Frontend works standalone during Issues `#5`–`#7`, then connects to the live Backend cleanly in Issue `#8`.

---

## 2. Core Pages / Routes

### Page 1: `/` — Public Feed & Search (Issue `#5`)
* **Top Navbar:** App logo/title + **"Post Item"** CTA button (`/post`).
* **Search & Filter Bar:**
  * Tabs/Pills: `All` | `Lost` | `Found`
  * Category Filter: `All` | `ID` | `Phone` | `Document` | `Wallet` | `Other`
  * Search Input (`q`): searches title, description, and area
  * Toggle to show/hide `Resolved` items (default `open` only)
* **Item Card List:**
  * Badge for `LOST` (amber/red) or `FOUND` (green) + Category tag
  * Masked `title`, `area`, `event_date`, and `description` preview
  * Privacy indicator badge (e.g., *"Verification required to unlock contact"* for `found` items)
  * Clicking a card opens `/items/:id`

---

### Page 2: `/post` — Post Lost or Found Form (Issue `#6`)
* **Type Toggle:** `I Lost Something` (`lost`) vs `I Found Something` (`found`)
* **Form Fields:**
  * `category` dropdown (`id`, `phone`, `document`, `wallet`, `other`)
  * `title` input with clear privacy warning helper:
    > *Privacy tip: Mask sensitive details—e.g. `Fayda ID (Name: A**** B****)`, never type full ID numbers or phone numbers here.*
  * `area` input (e.g., `"Megenagna, Addis Ababa"`)
  * `event_date` date picker
  * `description` textarea (safe public details only)
  * `contact_info` input (kept private—only revealed after verification)
  * **Shown ONLY when `type === "found"`:**
    * `secret_question` input (e.g., *"What are the last 4 digits of the ID?"*)
    * `secret_answer` input (e.g., *"4821"*)
* **After Submit (`201 Created`):**
  * Save `{ itemId, manageToken }` in browser `localStorage` (`lost_and_found_tokens`).
  * Display a clear confirmation banner showing the backup `manage_token` ("Save this code if you switch devices—you need it to mark this item returned or view finder reports") and a link to `/items/:id`.

---

### Page 3: `/items/:id` — Item Detail, Claim / Report & Poster Controls (Issue `#7`)
Displays full public `Item` info (`type`, `category`, `title`, `area`, `event_date`, `description`, `status`).

#### Case A: Item is `type === "found"` and `status === "open"`
* Show the `secret_question`.
* Show **"Claim This Item"** form:
  * `claimant_identifier` input (email or phone to track attempt limit)
  * `answer` input
  * Submit button → calls `POST /api/items/:id/claim`
* **Result States:**
  * `200 OK`: Show green success box revealing `contact_info` + reminder to meet in a safe public place.
  * `403 Forbidden`: Show error + exact `attempts_left` warning.
  * `429 Too Many Requests`: Disable form and show lockout message.

#### Case B: Item is `type === "lost"` and `status === "open"`
* Show **"I Found This Item"** form:
  * `finder_contact` input (private—sent only to owner)
  * `message` textarea (describe where/when found & proof details)
  * Submit button → calls `POST /api/items/:id/found-reports`
  * Show confirmation message (`201`) once submitted.

#### Case C: Poster Management Panel (Owner / Finder of the Post)
* Check `localStorage` for a saved `manage_token` for this `item.id` (also offer a small *"Have a manage code?"* paste input if opened from another browser).
* When a `manage_token` is available:
  * If `type === "lost"`: show **"View Finder Reports"** button (`GET /api/items/:id/found-reports` with `X-Manage-Token`) listing any submitted `finder_contact` + `message`.
  * Show **"Mark as Returned / Resolved"** button (`PATCH /api/items/:id/resolve` with `X-Manage-Token`) → updates UI badge to `RESOLVED`.
