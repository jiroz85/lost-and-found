# API Contract (`v0.1` MVP)

Both `/backend` and `/frontend` build strictly against this contract so both teammates can work in parallel without breaking integration.

---

## 1. Conventions & Error Format
* Base URL prefix: `/api`
* Content-Type: `application/json`
* Standard error format:
  ```json
  {
    "error": "Human-readable error message"
  }
  ```

---

## 2. Public `Item` Shape
> **CRITICAL PRIVACY RULE:** `GET /api/items` and `GET /api/items/:id` MUST NEVER include `secret_answer`, `secret_answer_hash`, `contact_info`, `manage_token`, or `manage_token_hash`.

```json
{
  "id": "b7e2c1a0-4f1a-4b2c-9a10-123456789abc",
  "type": "found",
  "category": "id",
  "title": "Fayda / Kebele ID (Name: A**** B****)",
  "description": "Found inside a blue minibus heading to Megenagna.",
  "area": "Megenagna, Addis Ababa",
  "event_date": "2026-12-30",
  "secret_question": "What are the last 4 digits on the ID?",
  "status": "open",
  "created_at": "2026-12-30T10:00:00Z"
}
```

### Allowed Enum Values
* `type`: `"lost"` | `"found"`
* `category`: `"id"` | `"phone"` | `"document"` | `"wallet"` | `"other"`
* `status`: `"open"` | `"resolved"`

*(Note: For `"lost"` items, `secret_question` is `null`.)*

---

## 3. Endpoints

### `GET /api/health`
Simple server health check for local setup verification.
* **Response `200 OK`:** `{ "status": "ok" }`

---

### `GET /api/items`
List and filter public Lost & Found items (sorted newest first).

* **Optional Query Params:**
  * `type`: `"lost"` | `"found"`
  * `category`: `"id"` | `"phone"` | `"document"` | `"wallet"` | `"other"`
  * `status`: `"open"` | `"resolved"` (default `"open"`)
  * `q`: case-insensitive keyword search across `title`, `description`, `area`
* **Response `200 OK`:**
  ```json
  {
    "items": [ /* Array of Public Item objects */ ]
  }
  ```

---

### `GET /api/items/:id`
Get a single public item by ID.
* **Response `200 OK`:** Public `Item` object (no private fields).
* **Response `404 Not Found`:** `{ "error": "Item not found" }`

---

### `POST /api/items`
Create a new `lost` or `found` item post.

* **Request Body:**
  ```json
  {
    "type": "found",
    "category": "id",
    "title": "Kebele ID (Name: S**** T****)",
    "description": "Found near Piassa taxi stand.",
    "area": "Piassa, Addis Ababa",
    "event_date": "2026-12-30",
    "contact_info": "@finder_tg or +2519...",
    "secret_question": "What is the holder's birth year on the ID?",
    "secret_answer": "1998"
  }
  ```
* **Validation Rules (`400 Bad Request` on failure):**
  * Required for all posts: `type`, `category`, `title` (min 3 chars), `description` (min 5 chars), `area`, `event_date`, `contact_info`.
  * Required additionally when `type === "found"`: `secret_question` and `secret_answer` (must be non-empty).
  * When `type === "lost"`: `secret_question` and `secret_answer` are ignored / stored as `null`.
* **Response `201 Created`:**
  ```json
  {
    "item": { /* Public Item object */ },
    "manage_token": "8f2a9d..."
  }
  ```
  > **Important:** `manage_token` is returned **only once** at creation time. The poster uses it later to resolve the post (or view found-reports for a `lost` item).

---

### `POST /api/items/:id/claim` *(For `type === "found"` items)*
Verify ownership of a Found item by answering its `secret_question`.

* **Request Body:**
  ```json
  {
    "claimant_identifier": "owner@example.com",
    "answer": "1998"
  }
  ```
* **Rules:**
  * Reject with `400` if item `type !== "found"` or `409` if `status === "resolved"`.
  * Normalize `answer` and `claimant_identifier` with `trim().toLowerCase()`.
  * Track attempts per `(item_id, claimant_identifier)` with a maximum of **3 failed attempts**.
* **Responses:**
  * `200 OK` (Correct answer):
    ```json
    {
      "verified": true,
      "contact_info": "@finder_tg or +2519..."
    }
    ```
  * `403 Forbidden` (Wrong answer, attempts remaining):
    ```json
    {
      "verified": false,
      "attempts_left": 2,
      "message": "Incorrect answer. 2 attempts remaining."
    }
    ```
  * `429 Too Many Requests` (Locked after 3 failed attempts):
    ```json
    {
      "verified": false,
      "attempts_left": 0,
      "message": "Too many failed attempts. Claims are locked for this identifier."
    }
    ```

---

### `POST /api/items/:id/found-reports` *(For `type === "lost"` items)*
Allow a finder to privately notify the owner of a Lost post without exposing the finder's contact publicly.

* **Request Body:**
  ```json
  {
    "finder_contact": "@bob_tg or +2519...",
    "message": "I found a black wallet matching this near Mexico square around 4 PM."
  }
  ```
* **Rules:**
  * Reject with `400` if item `type !== "lost"` or `409` if `status === "resolved"`.
* **Response `201 Created`:**
  ```json
  {
    "id": "rep_01",
    "message": "Your report was sent privately to the owner."
  }
  ```

---

### `GET /api/items/:id/found-reports` *(Poster Only — For `type === "lost"` items)*
View private found-reports submitted for a Lost item.

* **Required Header:** `X-Manage-Token: <manage_token>`
* **Responses:**
  * `200 OK`:
    ```json
    {
      "reports": [
        {
          "id": "rep_01",
          "finder_contact": "@bob_tg or +2519...",
          "message": "I found a black wallet matching this near Mexico square around 4 PM.",
          "created_at": "2026-12-30T14:20:00Z"
        }
      ]
    }
    ```
  * `401 Unauthorized` / `403 Forbidden`: Missing or invalid `X-Manage-Token`.

---

### `PATCH /api/items/:id/resolve` *(Poster Only)*
Mark an item as returned/resolved.

* **Required Header:** `X-Manage-Token: <manage_token>`
* **Request Body:** `{ "status": "resolved" }`
* **Responses:**
  * `200 OK`: `{ "item": { /* Updated Public Item object with status: "resolved" */ } }`
  * `401 Unauthorized` / `403 Forbidden`: Missing or invalid `X-Manage-Token`.
  * `404 Not Found`: `{ "error": "Item not found" }`
