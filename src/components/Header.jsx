import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { company, navLinks, services } from "../data.js";
import Icon from "./Icon.jsx";
import { Arrow, MARK } from "./Studio.jsx";

// Logo: white Wisp mark + name
export function Logo() {
  return (
    <span className="st-logo">
      <img src={MARK} alt="" width="480" height="259" />
      <span>Wisp Digital</span>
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

  // Close the menu whenever the page changes
  useEffect(() => setMenuOpen(false), [pathname]);

  // Stop the page from scrolling behind the open menu
  useEffect(() => {
    document.body.classList.toggle("st-menu-open", menuOpen);
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header className={`st-header ${scrolled ? "is-scrolled" : ""}`}>
        <nav className="container st-nav" aria-label="Main">
          <Link to="/" className="st-brand" aria-label={`${company.name} home`}>
            <Logo />
          </Link>

          <div className="st-links">
            {navLinks.map((link) =>
              link.to === "/services" ? (
                <div className="st-drop" key={link.to}>
                  <NavLink to={link.to} className={({ isActive }) => `st-link ${isActive ? "is-active" : ""}`}>
                    {link.label} <Icon name="chevron" size={12} />
                  </NavLink>
                  <div className="st-drop-menu">
                    {services.map((service) => (
                      <NavLink key={service.id} to={`/services/${service.id}`} className="st-drop-item">
                        <span className="st-drop-icon"><Icon name={service.icon} size={16} /></span>
                        <span>{service.title}</span>
                      </NavLink>
                    ))}
                    <Link to="/services" className="st-drop-all">All services →</Link>
                  </div>
                </div>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) => `st-link ${isActive ? "is-active" : ""}`}
                >
                  {link.label}
                </NavLink>
              )
            )}
          </div>

          <Link to="/contact" className="st-pill st-nav-cta">
            <span>Get a Free Quote</span>
            <i><Arrow size={14} /></i>
          </Link>
          <button
            type="button"
            className={`st-dots ${menuOpen ? "is-open" : ""}`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="st-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span></span><span></span><span></span><span></span>
          </button>
        </nav>
      </header>

      {/* Full-screen menu */}
      <div className={`st-menu ${menuOpen ? "is-open" : ""}`} id="st-menu" aria-hidden={!menuOpen}>
        <span className="st-glow" aria-hidden="true"></span>
        <div className="container st-menu-inner">
          <nav className="st-menu-links" aria-label="Menu">
            {navLinks.map((link, i) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                tabIndex={menuOpen ? 0 : -1}
                className={({ isActive }) => (isActive ? "is-active" : "")}
                style={{ transitionDelay: menuOpen ? `${0.05 + i * 0.05}s` : "0s" }}
              >
                <small>{String(i + 1).padStart(2, "0")}</small>
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="st-menu-side">
            <p className="st-menu-label">Services</p>
            {services.map((service) => (
              <Link key={service.id} to={`/services/${service.id}`} tabIndex={menuOpen ? 0 : -1}>{service.title}</Link>
            ))}
            <p className="st-menu-label">Say hello</p>
            <a href={`mailto:${company.email}`} tabIndex={menuOpen ? 0 : -1}>{company.email}</a>
            {company.whatsapp && (
              <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? 0 : -1}>
                WhatsApp {company.phone}
              </a>
            )}
            <Link to="/contact" className="st-pill" tabIndex={menuOpen ? 0 : -1}>
              <span>Get a Free Quote</span>
              <i><Arrow size={14} /></i>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
