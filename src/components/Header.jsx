import { useEffect, useState } from "react";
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="container nav">
        <a href="#top" className="logo" aria-label={`${company.name} home`} onClick={closeMenu}>
          <Logo />
        </a>

        <div className={`nav-links ${menuOpen ? "open" : ""}`} id="nav-links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link" onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-navy nav-cta-mobile" onClick={closeMenu}>
            Book a call
          </a>
        </div>

        <div className="nav-right">
          <a href="#contact" className="btn btn-navy btn-icon-end nav-cta">
            Book a call
            <span className="btn-icon-box"><Icon name="calendar" size={16} /></span>
          </a>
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
