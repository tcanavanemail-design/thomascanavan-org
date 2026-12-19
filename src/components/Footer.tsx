import { Link } from "react-router-dom";
import { navItems, profile } from "../data/profile";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <Link to="/" className="footer-brand">
          <img
            className="footer-lantern"
            src="/images/lantern-logo.png"
            alt=""
            width={376}
            height={903}
          />
          <span>{profile.name}</span>
        </Link>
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
