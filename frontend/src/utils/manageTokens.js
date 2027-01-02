const STORAGE_KEY = "lost_and_found_tokens";

function readTokens() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return [];

  const parsed = JSON.parse(saved);
  if (Array.isArray(parsed)) return parsed;
  if (parsed && typeof parsed === "object") {
    return Object.entries(parsed).map(([itemId, manageToken]) => ({
      itemId,
      manageToken,
    }));
  }
  if (!parsed) return [];
  throw new Error("Saved manage codes could not be read.");
}

export function saveManageToken(itemId, manageToken) {
  const tokens = readTokens().filter((entry) => entry?.itemId !== itemId);
  tokens.push({ itemId, manageToken });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tokens));
}

export function getManageToken(itemId) {
  return readTokens().find((entry) => entry?.itemId === itemId)?.manageToken ?? "";
}
