# Database Schema (`v0.1` MVP)

Designed to work cleanly in either **SQLite** (fastest for local `v0.1` development) or **PostgreSQL**.

---

## 1. Tables

### `items`
Stores both `lost` and `found` listings.

| Column | Type | Constraints | Notes |
| :--- | :--- | :--- | :--- |
| `id` | `TEXT` / `UUID` | `PRIMARY KEY` | Generated server-side (e.g., UUID v4) |
| `type` | `TEXT` | `NOT NULL`, `CHECK (type IN ('lost', 'found'))` | Listing kind |
| `category` | `TEXT` | `NOT NULL`, `CHECK (category IN ('id', 'phone', 'document', 'wallet', 'other'))` | Item category |
| `title` | `TEXT` | `NOT NULL` | Public masked title (no full IDs/phones) |
| `description` | `TEXT` | `NOT NULL` | Safe public description |
| `area` | `TEXT` | `NOT NULL` | Neighborhood/city (e.g., `"Megenagna, Addis Ababa"`) |
| `event_date` | `TEXT` | `NOT NULL` | ISO date `YYYY-MM-DD` |
| `contact_info` | `TEXT` | `NOT NULL` | **PRIVATE** — never returned on public `GET` |
| `secret_question` | `TEXT` | `NULL` | Required for `found`, `NULL` for `lost` |
| `secret_answer_hash` | `TEXT` | `NULL` | **PRIVATE** — hashed normalized answer (`trim().toLowerCase()`) |
| `manage_token_hash` | `TEXT` | `NOT NULL` | **PRIVATE** — SHA-256 hash of `manage_token` returned once on `POST` |
| `status` | `TEXT` | `NOT NULL DEFAULT 'open'`, `CHECK (status IN ('open', 'resolved'))` | Item lifecycle state |
| `created_at` | `TEXT` / `TIMESTAMP` | `NOT NULL` | ISO 8601 UTC timestamp |

---

### `claims`
Tracks verification attempts on **`found`** items to prevent brute-force guessing.

| Column | Type | Constraints | Notes |
| :--- | :--- | :--- | :--- |
| `id` | `TEXT` / `UUID` | `PRIMARY KEY` | Generated server-side |
| `item_id` | `TEXT` | `NOT NULL`, `FOREIGN KEY REFERENCES items(id)` | Target `found` item |
| `claimant_identifier` | `TEXT` | `NOT NULL` | Normalized (`trim().toLowerCase()`) email/phone/handle |
| `attempts` | `INTEGER` | `NOT NULL DEFAULT 0` | Incremented on failed guesses; locked at `>= 3` |
| `is_verified` | `INTEGER` / `BOOLEAN` | `NOT NULL DEFAULT 0` | `1` / `true` once answered correctly |
| `last_attempt_at` | `TEXT` / `TIMESTAMP` | `NOT NULL` | Updated on every claim try |

* **Required Index / Constraint:** `UNIQUE(item_id, claimant_identifier)` so each claimant gets at most 3 attempts per item.

---

### `found_reports`
Stores private "I Found This" responses submitted on **`lost`** items.

| Column | Type | Constraints | Notes |
| :--- | :--- | :--- | :--- |
| `id` | `TEXT` / `UUID` | `PRIMARY KEY` | Generated server-side |
| `item_id` | `TEXT` | `NOT NULL`, `FOREIGN KEY REFERENCES items(id)` | Target `lost` item |
| `finder_contact` | `TEXT` | `NOT NULL` | **PRIVATE** — visible only with valid `manage_token` |
| `message` | `TEXT` | `NOT NULL` | Where/when found + proof details |
| `created_at` | `TEXT` / `TIMESTAMP` | `NOT NULL` | ISO 8601 UTC timestamp |

---

## 2. Security Implementation Rules
1. **Hash `secret_answer` and `manage_token`:** Use SHA-256 (or bcrypt/scrypt for `secret_answer`) before saving so raw secrets never sit in plain text in the DB.
2. **Always normalize before hashing `secret_answer`:** `answer.trim().toLowerCase()` so `"1998"` and `" 1998 "` match cleanly.
3. **Use a explicit public column selector / DTO mapper:** Never `SELECT *` and pass straight to `res.json()`—always explicitly pick only public `Item` fields.
