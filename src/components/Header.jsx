import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { company, navLinks } from "../data.js";
import Icon from "./Icon.jsx";

export function Logo({ light = false }) {
  return (
    <span className={`logo-lockup ${light ? "is-light" : ""}`}>
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 40 40" width="40" height="40">
          <path d="M6 12 L13 29 L20 15 L27 29 L34 12" />
          <path d="M9 34 C 15 30, 23 30, 31 34" className="logo-wisp" />
        </svg>
      </span>
      <span className="logo-words">
        <span className="logo-name">WISP</span>
        <span className="logo-sub">DIGITAL</span>
      </span>
    </span>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the page changes
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="container nav" aria-label="Main">
        <Link to="/" className="logo" aria-label={`${company.name} home`}>
          <Logo />
        </Link>

        <div className={`nav-links ${menuOpen ? "open" : ""}`} id="nav-links">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => `nav-link ${isActive ? "is-active" : ""}`}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-navy nav-cta-mobile">
            Book a call
          </Link>
        </div>

        <div className="nav-right">
          <Link to="/contact" className="btn btn-navy btn-icon-end nav-cta">
            Book a call
            <span className="btn-icon-box"><Icon name="calendar" size={16} /></span>
          </Link>
          <button
            className="nav-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </header>
  );
}
