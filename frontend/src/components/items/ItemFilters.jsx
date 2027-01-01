import { Search, SlidersHorizontal } from "lucide-react";

const categories = [
  ["", "All categories"],
  ["id", "ID"],
  ["phone", "Phone"],
  ["document", "Document"],
  ["wallet", "Wallet"],
  ["other", "Other"],
];
const types = ["all", "lost", "found"];

export default function ItemFilters({ filters, onChange }) {
  return (
    <section className="filters-panel" aria-label="Search and filter items">
      <div className="filter-toolbar">
        <div className="filter-tabs" role="tablist" aria-label="Item type">
          {types.map((type) => (
            <button
              aria-selected={filters.type === type}
              className={`filter-tab ${filters.type === type ? "selected" : ""}`}
              key={type}
              onClick={() => onChange("type", type)}
              role="tab"
              type="button"
            >
              {type === "all" ? "Everything" : `${type[0].toUpperCase()}${type.slice(1)}`}
            </button>
          ))}
        </div>
        <label className="resolved-toggle">
          <input
            checked={filters.status === "resolved"}
            onChange={(event) => onChange("status", event.target.checked ? "resolved" : "open")}
            type="checkbox"
          />
          <span>Show resolved</span>
        </label>
      </div>
      <div className="filter-fields">
        <label className="search-field">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">Search title, details, or area</span>
          <input
            onChange={(event) => onChange("q", event.target.value)}
            placeholder="Search title, details, or area"
            type="search"
            value={filters.q}
          />
          <kbd>⌘ K</kbd>
        </label>
        <label className="select-field">
          <SlidersHorizontal size={17} aria-hidden="true" />
          <span className="sr-only">Filter category</span>
          <select
            onChange={(event) => onChange("category", event.target.value)}
            value={filters.category}
          >
            {categories.map(([value, label]) => (
              <option key={value || "all"} value={value}>{label}</option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
}
