import { HeartHandshake, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="footer-brand" to="/">
          <HeartHandshake size={18} /> Foundly
        </Link>
        <p>
          Built for kinder reunions. <ShieldCheck size={14} /> Private by design.
        </p>
        <span>Lost &amp; Found · v0.1</span>
      </div>
    </footer>
  );
}
