# GitHub Collaboration Guide (Beginner-to-Pro Playbook)

Both teammates follow this exact workflow on **every single task** so nobody breaks `main`, nobody duplicates work, and both learn real team engineering habits.

---

## 1. Golden Rules
1. **Never push or commit directly to `main`.** (`main` must always work.)
2. **One Issue = One Branch = One Pull Request.**
3. **Never touch your teammate’s folder** (`/backend` vs `/frontend`).
4. **Always check [TASKS.md](../TASKS.md)** before starting a task.

---

## 2. One-Time Setup (Day 1)
1. **Repo Owner** creates an empty repo on GitHub, pushes the starter files to `main`, invites **Collaborator** under *Settings → Collaborators*, and protects `main` under *Settings → Branches → Require a pull request before merging*.
2. **Collaborator** clones the repo:
   ```powershell
   git clone https://github.com/YOUR_USERNAME/lost-and-found.git
   cd lost-and-found
   ```
3. Verify your Git identity is set:
   ```powershell
   git config user.name
   git config user.email
   ```

---

## 3. Daily Loop (Repeat for Every Issue)

### Step 1: Pick an Issue
* Open GitHub Issues (and check `TASKS.md`).
* Assign the Issue to yourself so your teammate knows it's taken.

### Step 2: Sync `main` and Create a Feature Branch
```powershell
git checkout main
git pull origin main
git checkout -b feat/your-short-task-name
```
* Branch prefixes:
  * `feat/...` for a new feature (e.g., `feat/items-endpoints`)
  * `fix/...` for a bug fix (e.g., `fix/claim-attempt-count`)
  * `docs/...` for documentation updates (e.g., `docs/lock-stack-and-roles`)

### Step 3: Code & Test Locally
* Only edit files inside your owned folder (unless the Issue explicitly says `shared`).
* Run the app/tests locally to verify there are no crashes or syntax errors.
* Run `git status` to verify you didn't accidentally touch `.env`, DB files, or your teammate's folder.

### Step 4: Commit Cleanly
```powershell
git add .
git commit -m "feat: implement create and search items endpoints"
```
Use clean prefixes: `feat:`, `fix:`, `docs:`, `chore:`.

### Step 5: Push & Open a Pull Request (PR)
```powershell
git push -u origin feat/your-short-task-name
```
1. Go to GitHub → click **Compare & pull request**.
2. Target branch must be **`main`**.
3. Fill out the PR template checklist and write `Closes #<issue-number>` in the description.

### Step 6: Peer Review & Merge (Crucial!)
* **Do NOT merge your own PR.** Wait for your teammate to review it.
* **Reviewer checks:**
  1. Did they stay in their assigned folder?
  2. Does it match `docs/api-contract.md`?
  3. Are `secret_answer`, `contact_info`, and `manage_token` kept hidden on public routes?
  4. Leave at least **1 helpful comment or approval**, then click **Merge pull request** and **Delete branch**.

### Step 7: Sync Again Locally
Both teammates run:
```powershell
git checkout main
git pull origin main
```
Before starting the next Issue!

---

## 4. What If You Get a Merge Conflict?
Don't panic—it just means two branches edited the same lines (usually in shared files like `TASKS.md`).
1. Run:
   ```powershell
   git checkout main
   git pull origin main
   git checkout feat/your-branch
   git merge main
   ```
2. Open the conflicted file—Git marks the conflicting block with `<<<<<<<`, `=======`, `>>>>>>>`.
3. Keep the correct combined lines, delete the conflict markers, then run:
   ```powershell
   git add .
   git commit -m "chore: resolve merge conflict with main"
   git push
   ```
