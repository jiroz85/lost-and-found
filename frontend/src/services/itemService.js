import { initialItems, initialPrivateItems } from "../mocks/items.js";
import { apiRequest } from "./api.js";

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS !== "false";
const ITEMS_KEY = "lost_and_found_mock_items";
const PRIVATE_KEY = "lost_and_found_mock_private";
const ATTEMPTS_KEY = "lost_and_found_mock_attempts";
const REPORTS_KEY = "lost_and_found_mock_reports";

function readStorage(key, fallback) {
  const value = localStorage.getItem(key);
  return value === null ? fallback : JSON.parse(value);
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function itemsFromStorage() {
  return readStorage(ITEMS_KEY, initialItems);
}

function privateFromStorage() {
  return readStorage(PRIVATE_KEY, initialPrivateItems);
}

function token() {
  if (!globalThis.crypto?.randomUUID) {
    throw new Error("Secure random token generation is not available in this browser.");
  }
  return globalThis.crypto.randomUUID().replaceAll("-", "");
}

function matches(item, filters = {}) {
  const query = filters.q?.trim().toLowerCase();
  return (
    (!filters.type || item.type === filters.type) &&
    (!filters.category || item.category === filters.category) &&
    (!filters.status || item.status === filters.status) &&
    (!query ||
      [item.title, item.description, item.area]
        .join(" ")
        .toLowerCase()
        .includes(query))
  );
}

async function mockListItems(filters) {
  return itemsFromStorage()
    .filter((item) => matches(item, filters))
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

async function mockGetItem(id) {
  const item = itemsFromStorage().find((entry) => entry.id === id);
  if (!item) throw new Error("Item not found.");
  return item;
}

export async function listItems(filters = {}) {
  if (!USE_MOCKS) {
    const query = new URLSearchParams(
      Object.entries(filters).filter(([, value]) => value !== "" && value != null),
    );
    const result = await apiRequest(`/items${query.size ? `?${query}` : ""}`);
    return result.items;
  }
  return mockListItems(filters);
}

export async function getItem(id) {
  if (!USE_MOCKS) return apiRequest(`/items/${encodeURIComponent(id)}`);
  return mockGetItem(id);
}

export async function createItem(payload) {
  if (!USE_MOCKS) {
    const result = await apiRequest("/items", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return { item: result.item, manage_token: result.manage_token };
  }

  const now = new Date().toISOString();
  const item = {
    id: globalThis.crypto.randomUUID(),
    type: payload.type,
    category: payload.category,
    title: payload.title.trim(),
    description: payload.description.trim(),
    area: payload.area.trim(),
    event_date: payload.event_date,
    secret_question: payload.type === "found" ? payload.secret_question.trim() : null,
    status: "open",
    created_at: now,
  };
  const manageToken = token();
  const items = itemsFromStorage();
  items.unshift(item);
  saveStorage(ITEMS_KEY, items);
  saveStorage(PRIVATE_KEY, {
    ...privateFromStorage(),
    [item.id]: {
      secret_answer: payload.type === "found" ? payload.secret_answer.trim() : null,
      contact_info: payload.contact_info.trim(),
      manage_token: manageToken,
    },
  });
  return { item, manage_token: manageToken };
}

export async function claimItem(id, payload) {
  if (!USE_MOCKS) {
    return apiRequest(`/items/${encodeURIComponent(id)}/claim`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }

  const item = await mockGetItem(id);
  if (item.type !== "found") throw new Error("Only found items can be claimed.");
  if (item.status === "resolved") throw new Error("This item has already been resolved.");

  const attempts = readStorage(ATTEMPTS_KEY, {});
  const identifier = payload.claimant_identifier.trim().toLowerCase();
  const attemptKey = `${id}:${identifier}`;
  const failedAttempts = attempts[attemptKey] ?? 0;
  if (failedAttempts >= 3) {
    const error = new Error("Too many failed attempts. Claims are locked for this identifier.");
    error.status = 429;
    error.data = { attempts_left: 0 };
    throw error;
  }

  const privateItem = privateFromStorage()[id];
  if (payload.answer.trim().toLowerCase() === privateItem?.secret_answer?.toLowerCase()) {
    return { verified: true, contact_info: privateItem.contact_info };
  }

  const nextAttempts = failedAttempts + 1;
  attempts[attemptKey] = nextAttempts;
  saveStorage(ATTEMPTS_KEY, attempts);
  if (nextAttempts >= 3) {
    const error = new Error("Too many failed attempts. Claims are locked for this identifier.");
    error.status = 429;
    error.data = { attempts_left: 0 };
    throw error;
  }

  const attemptsLeft = 3 - nextAttempts;
  const error = new Error(`Incorrect answer. ${attemptsLeft} attempts remaining.`);
  error.status = 403;
  error.data = { attempts_left: attemptsLeft };
  throw error;
}

export async function createFoundReport(id, payload) {
  if (!USE_MOCKS) {
    return apiRequest(`/items/${encodeURIComponent(id)}/found-reports`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }

  const item = await mockGetItem(id);
  if (item.type !== "lost") throw new Error("Reports can only be sent for lost items.");
  if (item.status === "resolved") throw new Error("This item has already been resolved.");

  const reports = readStorage(REPORTS_KEY, {});
  const report = {
    id: globalThis.crypto.randomUUID(),
    finder_contact: payload.finder_contact.trim(),
    message: payload.message.trim(),
    created_at: new Date().toISOString(),
  };
  reports[id] = [...(reports[id] ?? []), report];
  saveStorage(REPORTS_KEY, reports);
  return { id: report.id, message: "Your report was sent privately to the owner." };
}

export async function getFoundReports(id, manageToken) {
  if (!USE_MOCKS) {
    return apiRequest(`/items/${encodeURIComponent(id)}/found-reports`, {
      headers: { "X-Manage-Token": manageToken },
    });
  }

  const privateItem = privateFromStorage()[id];
  if (!manageToken || manageToken !== privateItem?.manage_token) {
    const error = new Error("That manage code is not valid for this item.");
    error.status = 403;
    throw error;
  }
  return { reports: readStorage(REPORTS_KEY, {})[id] ?? [] };
}

export async function resolveItem(id, manageToken) {
  if (!USE_MOCKS) {
    return apiRequest(`/items/${encodeURIComponent(id)}/resolve`, {
      method: "PATCH",
      headers: { "X-Manage-Token": manageToken },
      body: JSON.stringify({ status: "resolved" }),
    });
  }

  const privateItem = privateFromStorage()[id];
  if (!manageToken || manageToken !== privateItem?.manage_token) {
    const error = new Error("That manage code is not valid for this item.");
    error.status = 403;
    throw error;
  }
  const items = itemsFromStorage();
  const item = items.find((entry) => entry.id === id);
  if (!item) throw new Error("Item not found.");
  item.status = "resolved";
  saveStorage(ITEMS_KEY, items);
  return { item };
}
