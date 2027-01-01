const labels = {
  id: "ID",
  phone: "Phone",
  document: "Document",
  wallet: "Wallet",
  other: "Other",
};

export function formatCategory(category) {
  return labels[category] ?? "Other";
}
