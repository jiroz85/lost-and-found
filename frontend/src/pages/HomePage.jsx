import { useMemo, useState } from "react";
import { ArrowDownRight, ShieldCheck, Sparkles } from "lucide-react";
import EmptyState from "../components/common/EmptyState.jsx";
import Loading from "../components/common/Loading.jsx";
import ItemCard from "../components/items/ItemCard.jsx";
import ItemFilters from "../components/items/ItemFilters.jsx";
import useItems from "../hooks/useItems.js";

export default function HomePage() {
  const [filters, setFilters] = useState({
    type: "all",
    category: "",
    q: "",
    status: "open",
  });
  const requestFilters = useMemo(
    () => ({ ...filters, type: filters.type === "all" ? "" : filters.type }),
    [filters],
  );
  const { items, loading, error } = useItems(requestFilters);

  function updateFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  return (
    <main>
      <section className="hero page-shell">
        <div className="hero-copy">
          <div className="hero-kicker"><Sparkles size={14} /> A little help goes a long way</div>
          <h1>Lost something?<br /><em>Let’s find its way home.</em></h1>
          <p>A thoughtful community board for lost belongings and the people trying to return them.</p>
          <a className="hero-scroll" href="#item-board">Explore the board <ArrowDownRight size={17} /></a>
        </div>
        <div className="hero-aside">
          <div className="hero-stamp"><span>Good things</span><strong>find<br />their way.</strong><span>one connection at a time</span></div>
          <div className="hero-privacy"><ShieldCheck size={17} /><span><b>Your privacy comes first</b><br />Contact details stay hidden until needed.</span></div>
        </div>
        <span className="hero-index">COMMUNITY / 001</span>
      </section>

      <section className="board-section page-shell" id="item-board">
        <div className="section-intro">
          <div><p className="eyebrow">The community board</p><h2>Small things, <em>big relief.</em></h2></div>
          <p>Every listing is a chance to turn a stressful day around.</p>
        </div>
        <ItemFilters filters={filters} onChange={updateFilter} />
        {error && <div className="notice error" role="alert">{error}</div>}
        {loading ? (
          <Loading label="Gathering the latest listings" />
        ) : items.length ? (
          <div className="item-grid">
            {items.map((item) => <ItemCard item={item} key={item.id} />)}
          </div>
        ) : (
          <EmptyState title="Nothing here just yet">
            Try a different search, or post a listing to get the word out.
          </EmptyState>
        )}
        {!loading && !error && items.length > 0 && (
          <p className="results-note">{items.length} {items.length === 1 ? "listing" : "listings"} on the board</p>
        )}
      </section>
      <section className="privacy-strip">
        <div className="page-shell privacy-strip-inner">
          <span className="privacy-strip-icon"><ShieldCheck size={21} /></span>
          <div><p className="eyebrow">Designed with care</p><h2>Helpful details, not private ones.</h2></div>
          <p>Share enough for the right person to recognize an item. Personal contact information is only shared after verification.</p>
        </div>
      </section>
    </main>
  );
}
