import { ArrowUpRight, CircleDot } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="Foundly home">
          <span className="brand-mark">
            <CircleDot size={20} strokeWidth={2.2} />
          </span>
          <span>foundly</span>
        </Link>
        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Browse items
          </NavLink>
          <Link className="button button-dark nav-cta" to="/post">
            Post an item <ArrowUpRight size={16} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
