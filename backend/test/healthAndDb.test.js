import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, before, describe, it } from "node:test";
import { createApp } from "../src/app.js";
import { initDatabase } from "../src/db/database.js";

function insertSampleItem(db, overrides = {}) {
  const item = {
    id: "item-001",
    type: "found",
    category: "id",
    title: "Kebele ID (Name: S**** T****)",
    description: "Found near Piassa taxi stand.",
    area: "Piassa, Addis Ababa",
    event_date: "2026-12-30",
    contact_info: "@finder_tg",
    secret_question: "What is the birth year?",
    secret_answer_hash: "hashed-answer",
    manage_token_hash: "hashed-token",
    status: "open",
    created_at: "2026-12-30T10:00:00Z",
    ...overrides,
  };

  db.prepare(
    `INSERT INTO items (
      id, type, category, title, description, area, event_date,
      contact_info, secret_question, secret_answer_hash, manage_token_hash,
      status, created_at
    ) VALUES (
      @id, @type, @category, @title, @description, @area, @event_date,
      @contact_info, @secret_question, @secret_answer_hash, @manage_token_hash,
      @status, @created_at
    )`,
  ).run(item);
}

describe("Database initialization and constraints", () => {
  it("creates items, claims, and found_reports tables on disk", () => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "laf-db-test-"));
    const dbPath = path.join(tempDir, "nested", "test.sqlite");
    const db = initDatabase(dbPath);

    try {
      const tables = db
        .prepare("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name")
        .all()
        .map((row) => row.name);

      assert.deepEqual(tables, ["claims", "found_reports", "items"]);
      assert.equal(fs.existsSync(dbPath), true);
    } finally {
      db.close();
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it("enforces CHECK, FOREIGN KEY, and UNIQUE(item_id, claimant_identifier) constraints", () => {
    const db = initDatabase(":memory:");

    try {
      insertSampleItem(db);

      assert.throws(() => {
        insertSampleItem(db, { id: "bad-type", type: "stolen" });
      }, /CHECK constraint failed/);

      assert.throws(() => {
        insertSampleItem(db, { id: "bad-category", category: "keys" });
      }, /CHECK constraint failed/);

      assert.throws(() => {
        insertSampleItem(db, { id: "bad-status", status: "archived" });
      }, /CHECK constraint failed/);

      assert.throws(() => {
        db.prepare(
          `INSERT INTO claims (id, item_id, claimant_identifier, last_attempt_at)
           VALUES ('claim-orphan', 'missing-item', 'user@example.com', '2026-12-30T11:00:00Z')`,
        ).run();
      }, /FOREIGN KEY constraint failed/);

      db.prepare(
        `INSERT INTO claims (id, item_id, claimant_identifier, last_attempt_at)
         VALUES ('claim-1', 'item-001', 'owner@example.com', '2026-12-30T11:00:00Z')`,
      ).run();

      assert.throws(() => {
        db.prepare(
          `INSERT INTO claims (id, item_id, claimant_identifier, last_attempt_at)
           VALUES ('claim-2', 'item-001', 'owner@example.com', '2026-12-30T11:01:00Z')`,
        ).run();
      }, /UNIQUE constraint failed/);

      db.prepare(
        `INSERT INTO found_reports (id, item_id, finder_contact, message, created_at)
         VALUES ('rep-1', 'item-001', '+251900000000', 'Found near Mexico square.', '2026-12-30T12:00:00Z')`,
      ).run();

      assert.throws(() => {
        db.prepare(
          `INSERT INTO found_reports (id, item_id, finder_contact, message, created_at)
           VALUES ('rep-orphan', 'missing-item', '+251900000000', 'Found.', '2026-12-30T12:00:00Z')`,
        ).run();
      }, /FOREIGN KEY constraint failed/);
    } finally {
      db.close();
    }
  });
});

describe("Express server health, CORS, and error handling", () => {
  let db;
  let server;
  let baseUrl;

  before(async () => {
    db = initDatabase(":memory:");
    const app = createApp({ db, corsOrigin: "http://localhost:5173" });
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
    db.close();
  });

  it("GET /api/health returns 200 ok with allowed CORS origin", async () => {
    const response = await fetch(`${baseUrl}/api/health`, {
      headers: { Origin: "http://localhost:5173" },
    });

    assert.equal(response.status, 200);
    assert.equal(response.headers.get("access-control-allow-origin"), "http://localhost:5173");
    assert.deepEqual(await response.json(), { status: "ok" });
  });

  it("omits CORS allow header for disallowed origins", async () => {
    const response = await fetch(`${baseUrl}/api/health`, {
      headers: { Origin: "https://evil.example.com" },
    });

    assert.equal(response.status, 200);
    assert.equal(response.headers.get("access-control-allow-origin"), null);
  });

  it("returns standard JSON error for unknown routes and invalid JSON", async () => {
    const notFound = await fetch(`${baseUrl}/api/unknown`);
    assert.equal(notFound.status, 404);
    assert.deepEqual(await notFound.json(), { error: "Not found" });

    const badJson = await fetch(`${baseUrl}/api/health`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{bad json",
    });
    assert.equal(badJson.status, 400);
    assert.deepEqual(await badJson.json(), { error: "Invalid JSON payload" });
  });
});
