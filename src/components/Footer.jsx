import { Link } from "react-router-dom";
import { company, navLinks, services } from "../data.js";
import { Logo } from "./Header.jsx";
import { Pill } from "./Studio.jsx";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="st-footer">
      <div className="container">
        <div className="st-foot-top">
          <div className="st-foot-brand">
            <Logo />
            <p className="st-foot-tag">{company.tagline}</p>
            <p>A boutique digital studio crafting websites, software, ads, marketing and content.</p>
            <Pill />
          </div>

          <div className="st-foot-cols">
            <nav aria-label="Pages">
              <p>Pages</p>
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to}>{link.label}</Link>
              ))}
            </nav>
            <nav aria-label="Services">
              <p>Services</p>
              {services.map((service) => (
                <Link key={service.id} to={`/services/${service.id}`}>{service.title}</Link>
              ))}
            </nav>
            <div>
              <p>Contact</p>
              <a href={`mailto:${company.email}`}>{company.email}</a>
              {company.whatsapp ? (
                <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">{company.phone}</a>
              ) : (
                <span>{company.phone}</span>
              )}
            </div>
          </div>
        </div>

        <p className="st-foot-word" aria-hidden="true">Wisp Digital</p>

        <div className="st-foot-bottom">
          <p>© {year} {company.name}. All rights reserved.</p>
          <Link to="/privacy">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}
