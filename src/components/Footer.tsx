import { Link } from "react-router-dom";
import { navItems, profile } from "../data/profile";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p>
          {profile.name} · {profile.location}
        </p>
        <nav aria-label="Footer">
          {navItems.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
