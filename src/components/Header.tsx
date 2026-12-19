import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { navItems, profile } from "../data/profile";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <img
            className="brand-lantern"
            src="/images/lantern-logo.png"
            alt=""
            width={376}
            height={903}
          />
          <span className="brand-wordmark">{profile.name}</span>
        </NavLink>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close menu" : "Open menu"}
        </button>
        <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? "is-active" : undefined)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
