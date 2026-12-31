# Lost & Found Platform (`v0.1` MVP)

A **privacy-first Lost & Found platform** for IDs, phones, bank cards, and documents—built with hidden-detail verification to prevent fake claims and protect personal data.

## Start Here (Read in Order)
1. **[AGENTS.md](./AGENTS.md)** — Master rules for both teammates and AI assistants (non-duplication, privacy, stack, Git workflow).
2. **[PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md)** — Full problem statement, system journeys (`lost` & `found`), and `v0.1`–`v0.3` roadmap.
3. **[TASKS.md](./TASKS.md)** — Live task ownership board (`#1`–`#8`). Check before coding!
4. **[docs/GITHUB_WORKFLOW.md](./docs/GITHUB_WORKFLOW.md)** — Step-by-step Git branching, PR, and review guide.
5. **Technical Specs:**
   * [docs/api-contract.md](./docs/api-contract.md) — REST endpoints & JSON payloads
   * [docs/database-schema.md](./docs/database-schema.md) — Database tables & security constraints
   * [docs/ui-screens.md](./docs/ui-screens.md) — Frontend pages & UX flows

## Repository Structure

```text
├── AGENTS.md                 # Shared AI + Developer rules (single source of truth)
├── PROJECT_OVERVIEW.md       # System design & roadmap
├── TASKS.md                  # Ownership board (prevents duplicate work)
├── .github/                  # PR & Issue templates
├── docs/
│   ├── api-contract.md
│   ├── database-schema.md
│   ├── ui-screens.md
│   └── GITHUB_WORKFLOW.md
├── backend/                  # Owned exclusively by Backend Developer
└── frontend/                 # Owned exclusively by Frontend Developer
```

## Quick Collaboration Rules
* **Never push directly to `main`.**
* One Issue = One Branch (`feat/...`, `fix/...`, `docs/...`) = One Pull Request.
* Wait for your teammate’s review & approval before merging any PR.
