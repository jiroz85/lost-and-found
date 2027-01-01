# GitHub Collaboration Playbook (Beginner-to-Pro)

> **Golden Rules:** Never push to `main` • One Issue = One Branch = One PR • Stay inside your folder (`/backend` vs `/frontend`) • Never merge your own PR.

---

## 1. Phase 0 — One-Time Day-1 Setup

### Repo Owner (`@jiroz85`) Checklist
1. Push starter docs to `main` at `https://github.com/jiroz85/lost-and-found.git`.
2. **Invite Collaborator:** GitHub Repo → **Settings → Collaborators → Add people** → enter your teammate's GitHub username.
3. **Protect `main`:** Repo → **Settings → Rules → Rulesets** (or **Branches → Add branch protection rule**) for `main`:
   * Enable **Require a pull request before merging**
   * Enable **Require approvals (1)**
4. **Create Issues `#1`–`#8`:** Under **Issues → New issue**, create Issues matching [TASKS.md](../TASKS.md) so each task has a trackable `#id`.

### Collaborator (Frontend Owner) Checklist
1. Open GitHub / email and **Accept** the collaborator invitation (you can clone without accepting, but you **cannot** push branches or review PRs until you accept).
2. Clone the repo and enter the folder:
   ```powershell
   git clone https://github.com/jiroz85/lost-and-found.git
   cd lost-and-found
   ```
3. Set your Git identity (if not already set):
   ```powershell
   git config user.name "Your Name"
   git config user.email "your-github-email@example.com"
   ```

---

## 2. Daily Feature Loop (Repeat for Every Issue)

### Step 1 — Claim the Issue
* Check [TASKS.md](../TASKS.md) and **GitHub Issues**.
* Open your Issue on GitHub and click **Assign yourself** so your teammate sees it is taken.

### Step 2 — Sync `main` & Create Your Branch
Always branch from the latest `main`:
```powershell
git checkout main
git pull origin main
git checkout -b feat/your-short-name
```
* Use exact branch names from [TASKS.md](../TASKS.md) (`docs/...`, `feat/...`, `fix/...`).

### Step 3 — Build & Verify Locally
* Edit **only** files in your assigned folder (`/backend` or `/frontend`) unless working on a shared Issue (`#1`, `#8`).
* Verify your code runs cleanly and matches [docs/api-contract.md](./api-contract.md).
* Inspect changed files before staging:
  ```powershell
  git status
  ```
  *(Confirm no `.env`, `node_modules/`, `.venv/`, `*.sqlite`/`*.db`, or teammate files appear.)*

### Step 4 — Commit & Push Your Branch
```powershell
git add .
git commit -m "feat: short description of what you built"
git push -u origin feat/your-short-name
```
* Commit prefixes: `feat:` (new feature), `fix:` (bug fix), `docs:` (docs), `chore:` (setup/config).

### Step 5 — Open a Pull Request (PR)
1. On GitHub, click **Compare & pull request**.
2. Confirm base branch is **`main`** ← compare branch is your `feat/...` branch.
3. Fill out the PR checklist and write `Closes #<issue-number>` in the description.
4. Request your teammate under **Reviewers** (right sidebar).

### Step 6 — Peer Review & Merge (Teammate Action)
* **Reviewer checks on GitHub ("Files changed" tab):**
  1. Only the right folder (`/backend` or `/frontend`) was modified.
  2. Endpoints/payloads match [docs/api-contract.md](./api-contract.md).
  3. Zero public PII leaks (`secret_answer`, `contact_info`, `finder_contact`, `manage_token`).
* Optional: test the PR branch locally before approving:
  ```powershell
  git fetch origin
  git checkout feat/teammate-branch
  ```
* Click **Review changes → Approve** (leave at least 1 helpful comment), then **Merge pull request → Delete branch**.

### Step 7 — Sync Local Repo Before Next Issue
Both teammates run:
```powershell
git checkout main
git pull origin main
git branch -d feat/your-merged-branch
```

---

## 3. Handling Merge Conflicts (If Both Edited Same Lines)
```powershell
git checkout main
git pull origin main
git checkout feat/your-branch
git merge main
```
Open the conflicted file, remove `<<<<<<<`, `=======`, `>>>>>>>` keeping the right combined lines, then:
```powershell
git add .
git commit -m "chore: resolve merge conflict with main"
git push
```
