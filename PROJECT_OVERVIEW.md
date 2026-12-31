# Project Overview — Privacy-First Lost & Found System

> A real-world Lost & Found platform for IDs, phones, bank cards, and documents—engineered with privacy-by-default and ownership verification to eliminate fake claims and personal data leaks.

---

## 1. The Real-World Problem
In everyday life (especially in cities like Addis Ababa and across Ethiopia), losing critical belongings—**Kebele IDs, Fayda National IDs, Passports, Driver’s Licenses, Bank/ATM cards, Student IDs, or Smartphones**—creates massive stress:
1. **Fragmented Chaos:** Reports are buried inside dozens of random Telegram channels, Facebook groups, and word-of-mouth posts.
2. **Dangerous Privacy Leaks:** Well-meaning finders post unblurred photos of found IDs/documents online, exposing full names, ID numbers, faces, birth dates, and addresses to identity theft.
3. **Fake Claims & Scams:** Scammers try to claim phones, wallets, and valuables that don't belong to them—or try to brute-force verification details.

---

## 2. How the System Solves This (End-to-End Architecture)

### Two Core User Journeys (Both Handled Safely)

#### Journey A — Someone **Finds** an Item (`type: "found"`)
1. The finder posts masked details (e.g., *"Fayda ID • Name: A•••• B•••• • Found near Megenagna"*), their private contact info, and **1 secret verification question + answer** (e.g., *"What are the last 4 digits of the ID?"* or *"What image is on the phone lock screen?"*).
2. The server stores the `secret_answer` and `contact_info` **privately** (never sent to public feeds) and returns a one-time `manage_token` to the finder.
3. Public users search/browse only the masked listing.
4. When the true owner finds the post, they submit a claim (`POST /api/items/:id/claim`) answering the secret question.
   * **Match:** Finder’s `contact_info` unlocks so they can arrange a safe public meetup.
   * **Wrong Answer:** Remaining attempts drop (`3 → 2 → 1 → 0`). At `0`, claims from that identifier are locked (`429`) to stop guessing/brute-forcing.
5. Once returned, the finder uses their `manage_token` to mark the item `resolved`.

#### Journey B — Someone **Loses** an Item (`type: "lost"`)
1. The owner posts masked details of what they lost, where, and when, and receives a private `manage_token`.
2. If a finder sees the Lost post, they click **"I Found This"** and submit a private found-report (`POST /api/items/:id/found-reports`) with a proof message and their contact info.
3. Public users cannot read these reports—**only the owner holding `manage_token`** can view them (`GET /api/items/:id/found-reports`), verify the finder, reach out, and mark the post `resolved`.

---

## 3. Product Roadmap (Simple `v0.1` → Real Scale `v0.3`)

### `v0.1` — Core Working MVP *(Current Target)*
* Dual-flow posting (`lost` and `found`) with strict field masking
* Secret-question claim verification + 3-attempt anti-scam lockout
* Private found-reports for `lost` listings + `manage_token` resolution
* Search & filter feed (`type`, `category`, `area`, `q`, `status`)
* Clean REST API + responsive frontend built strictly from `/docs/api-contract.md`

### `v0.2` — Smart Matching, User Accounts & Image Privacy Shield
* **Automated Match Suggestions:** Two-way matching engine comparing `lost` ↔ `found` items by category, area/time proximity, hashed ID/IMEI, and **cross-script Amharic (Fidel) ↔ Latin phonetic fuzzy name matching** (`ዮሐንስ` ↔ `Yohannes`).
* **Auto-Redaction & Image Blurring:** Client + OCR/face-detection pipeline to blur faces, barcodes, and ID numbers before upload.
* **User Accounts & Trust Scores:** Authenticated accounts replacing browser-only `manage_token`, plus reputation scores and abuse reporting.

### `v0.3` — Community Adoption & Safe Handover
* **Telegram Bot Integration:** Post items and receive instant match alerts directly inside Telegram.
* **Multilingual UI:** Amharic, Afaan Oromo, and English language toggle.
* **Safe Handover Zones & PIN:** Suggested public meetup points (campus security, *woreda*/police *tabiya*, public plazas) + 6-digit handover confirmation PIN.

---

## 4. Repository Layout & Separation of Concerns

```text
lost-and-found/
├── AGENTS.md                 # Master AI & team rulebook
├── PROJECT_OVERVIEW.md       # Full product & architectural context
├── TASKS.md                  # Live task board & role ownership
├── README.md                 # Repo landing page
├── .gitignore                # Ignores deps, envs, local DBs
├── .github/
│   ├── pull_request_template.md
│   └── ISSUE_TEMPLATE/task.md
├── docs/
│   ├── api-contract.md       # Exact API contract between frontend & backend
│   ├── database-schema.md    # Exact DB tables, columns & security rules
│   ├── ui-screens.md         # Exact frontend screens, flows & UX rules
│   └── GITHUB_WORKFLOW.md    # Beginner-to-pro GitHub collaboration guide
├── backend/                  # Owned by Backend Developer ONLY
└── frontend/                 # Owned by Frontend Developer ONLY
```

---

## 5. Success Criteria for `v0.1`
We consider `v0.1.0` complete when:
1. Both teammates have collaborated exclusively through **Issues, feature branches, and peer-reviewed PRs** (zero direct pushes to `main`).
2. A user can post a **Found** item with a secret question, fail verification up to 3 times (getting locked out), succeed with the right answer, reveal contact info, and resolve the post using `manage_token`.
3. A user can post a **Lost** item, receive a private found-report, inspect it using `manage_token`, and resolve the post.
4. No public API response ever leaks `secret_answer`, `contact_info`, `finder_contact`, or `manage_token`.
