import { Link } from "react-router-dom";
import { company, navLinks, services } from "../data.js";
import { Logo } from "./Header.jsx";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo light />
            <p className="footer-tagline">{company.tagline}</p>
            <p className="footer-about">
              A boutique digital studio crafting websites, software, ads, marketing and content.
            </p>
          </div>

          <div className="footer-cols">
            <nav className="footer-col" aria-label="Pages">
              <p className="footer-heading">Pages</p>
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to}>{link.label}</Link>
              ))}
            </nav>
            <nav className="footer-col" aria-label="Services">
              <p className="footer-heading">Services</p>
              {services.map((service) => (
                <Link key={service.id} to={`/services#${service.id}`}>{service.title}</Link>
              ))}
            </nav>
            <div className="footer-col">
              <p className="footer-heading">Contact</p>
              <a href={`mailto:${company.email}`}>{company.email}</a>
              <span>{company.phone}</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} {company.name}. All rights reserved.</p>
          <Link to="/privacy">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}
