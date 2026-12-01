import { useEffect, useState } from "react";
import { company, navLinks } from "../data.js";

export function WispMark({ className = "" }) {
  return (
    <svg className={`wisp-mark ${className}`} width="38" height="14" viewBox="0 0 38 14" aria-hidden="true">
      <path d="M2 10 C 8 3, 14 3, 20 8 S 30 12, 36 4" />
    </svg>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${scrolled || menuOpen ? "is-solid" : ""}`}>
      <nav className="container nav">
        <a href="#top" className="logo" aria-label={`${company.name} home`} onClick={closeMenu}>
          <WispMark />
          <span className="logo-text">{company.name}</span>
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

        <div className={`nav-links ${menuOpen ? "open" : ""}`} id="nav-links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link" onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-gold btn-sm" onClick={closeMenu}>
            Start a project
          </a>
        </div>
      </nav>
    </header>
  );
}
