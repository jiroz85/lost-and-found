import { formatCategory } from "../../utils/formatCategory.js";

export default function ItemBadge({ item }) {
  return (
    <div className="item-badges">
      <span className={`type-badge ${item.type}`}>{item.type}</span>
      <span className="category-badge">{formatCategory(item.category)}</span>
      {item.status === "resolved" && <span className="resolved-badge">Resolved</span>}
    </div>
  );
}
