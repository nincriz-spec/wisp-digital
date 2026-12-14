import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { company, navLinks, services } from "../data.js";
import Icon from "./Icon.jsx";

export function Logo({ light = false }) {
  return (
    <span className={`logo-lockup ${light ? "is-light" : ""}`}>
      <img
        className="logo-mark-img"
        src={light ? "/brand/wisp-mark-white.png" : "/brand/wisp-mark.png"}
        alt=""
        width="480"
        height="258"
      />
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
  const [dropOpen, setDropOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the page changes
  useEffect(() => {
    setMenuOpen(false);
    setDropOpen(false);
  }, [pathname]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="top-bar">
        <div className="container top-bar-inner">
          <span className="top-bar-tagline">{company.tagline}</span>
          <span className="top-bar-contact">
            <a href={`mailto:${company.email}`}>
              <Icon name="mail" size={14} /> {company.email}
            </a>
            {company.whatsapp && (
              <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">
                <Icon name="chat" size={14} /> WhatsApp {company.phone}
              </a>
            )}
          </span>
        </div>
      </div>
      <nav className="container nav" aria-label="Main">
        <Link to="/" className="logo" aria-label={`${company.name} home`}>
          <Logo light />
        </Link>

        <div className={`nav-links ${menuOpen ? "open" : ""}`} id="nav-links">
          {navLinks.map((link) =>
            link.to === "/services" ? (
              <div className={`nav-drop ${dropOpen ? "is-open" : ""}`} key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) => `nav-link nav-drop-trigger ${isActive ? "is-active" : ""}`}
                  aria-haspopup="true"
                  aria-expanded={dropOpen}
                >
                  {link.label}
                </NavLink>
                <button
                  type="button"
                  className="nav-drop-toggle"
                  aria-label="Show services"
                  aria-expanded={dropOpen}
                  onClick={() => setDropOpen((open) => !open)}
                >
                  <Icon name="chevron" size={14} />
                </button>
                <div className="nav-drop-menu">
                  {services.map((service) => (
                    <NavLink key={service.id} to={`/services/${service.id}`} className="nav-drop-item">
                      <span className="nav-drop-icon"><Icon name={service.icon} size={16} /></span>
                      <span>{service.title}</span>
                    </NavLink>
                  ))}
                  <Link to="/services" className="nav-drop-all">
                    All services <Icon name="arrow" size={13} />
                  </Link>
                </div>
              </div>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) => `nav-link ${isActive ? "is-active" : ""}`}
              >
                {link.label}
              </NavLink>
            )
          )}
          <Link to="/contact" className="btn btn-navy nav-cta-mobile">
            Get a Free Quote
          </Link>
        </div>

        <div className="nav-right">
          <Link to="/contact" className="btn btn-navy btn-icon-end nav-cta">
            Get a Free Quote
            <span className="btn-icon-box"><Icon name="arrow" size={16} /></span>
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
