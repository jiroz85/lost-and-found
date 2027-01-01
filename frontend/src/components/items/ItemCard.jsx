import { ArrowUpRight, CalendarDays, MapPin, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import ItemBadge from "./ItemBadge.jsx";
import { formatDate } from "../../utils/formatDate.js";

export default function ItemCard({ item }) {
  return (
    <Link className="item-card" to={`/items/${item.id}`}>
      <div className="card-topline">
        <ItemBadge item={item} />
        <ArrowUpRight className="card-arrow" size={18} />
      </div>
      <h2>{item.title}</h2>
      <p className="card-description">{item.description}</p>
      <div className="card-meta">
        <span><MapPin size={15} />{item.area}</span>
        <span><CalendarDays size={15} />{formatDate(item.event_date)}</span>
      </div>
      {item.type === "found" && item.status === "open" && (
        <div className="privacy-note"><ShieldCheck size={15} /> Verification required to unlock contact</div>
      )}
    </Link>
  );
}
