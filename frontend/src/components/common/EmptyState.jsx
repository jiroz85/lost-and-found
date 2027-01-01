import { SearchX } from "lucide-react";

export default function EmptyState({ title, children }) {
  return (
    <section className="empty-state">
      <span className="empty-icon">
        <SearchX size={21} />
      </span>
      <h2>{title}</h2>
      <p>{children}</p>
    </section>
  );
}
