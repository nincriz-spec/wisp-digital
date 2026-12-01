import { company, navLinks } from "../data.js";
import { WispMark } from "./Header.jsx";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <WispMark />
            <p className="footer-wordmark">{company.name}</p>
            <p className="footer-tagline">{company.tagline}</p>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
            <a href="#contact">Contact</a>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>© {year} {company.name}. All rights reserved.</p>
          <a href="#top" className="back-top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
