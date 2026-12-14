import { Link, Navigate } from "react-router-dom";
import { company } from "../data.js";
import { offer, starterPackages } from "../offer.js";
import Icon from "../components/Icon.jsx";

function CheckCircle() {
  return (
    <span className="of-check" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}

export function PhoneAd() {
  return (
    <div className="of-phone-wrap" aria-hidden="true">
      <div className="of-phone">
        <div className="of-notch"></div>
        <div className="of-screen">
          <div className="of-post-head">
            <span className="of-avatar"></span>
            <span>
              <strong>Your Business</strong>
              <small>Sponsored · 🌐</small>
            </span>
          </div>
          <p className="of-post-text">
            Sunset views, fresh food, and rooms ready for you this weekend. Message us to book! 🌴
          </p>
          <div className="of-post-image">
            <span className="of-sun"></span>
            <span className="of-sea"></span>
            <span className="of-sand"></span>
          </div>
          <div className="of-post-cta">
            <span>Book your stay</span>
            <em>Send message</em>
          </div>
          <div className="of-post-like">👍 Like</div>
        </div>
      </div>

      <div className="of-bubble of-bubble-1">
        <span className="of-bubble-icon is-blue">
          <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M12 3C6.5 3 2 7 2 12c0 2.6 1.2 4.9 3.2 6.5V22l3.3-1.8c1.1.3 2.3.5 3.5.5 5.5 0 10-4 10-9s-4.5-9-10-9z" /></svg>
        </span>
        <span>
          <small>New message</small>
          Is this Saturday still available?
        </span>
      </div>
      <div className="of-bubble of-bubble-2">
        <span className="of-bubble-icon is-green">
          <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" /></svg>
        </span>
        <span>
          <small>WhatsApp</small>
          Hi! How much is it per night?
        </span>
      </div>
    </div>
  );
}

function PriceCard({ pkg }) {
  return (
    <article className={`of-card ${pkg.popular ? "is-popular" : ""}`}>
      {pkg.popular && <span className="of-popular">Most popular</span>}
      <h3 className="of-card-name">{pkg.name}</h3>
      <p className="of-scope">{pkg.scope}</p>
      <ul className="of-features">
        {pkg.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <Link
        to="/contact"
        state={{ quote: { service: pkg.name, package: pkg.name } }}
        className={`btn ${pkg.popular ? "of-btn-dark" : "of-btn-gold"}`}
      >
        Get started <Icon name="arrow" size={16} />
      </Link>
    </article>
  );
}

// Slim promo strip for the home page
export function OfferStrip() {
  return (
    <div className="container">
      <Link to="/#packages" className="of-strip reveal">
        <span className="of-strip-badge">{offer.badge}</span>
        <span className="of-strip-text">
          Starter packages for local businesses — <strong>special rates for our first 5 clients.</strong>
        </span>
        <span className="of-strip-link">
          See packages <Icon name="arrow" size={15} />
        </span>
      </Link>
    </div>
  );
}

// Starter packages section (shown at the bottom of the home page)
export function StarterPackages({ showIntro = true }) {
  return (
    <div className="offer-page" id="packages">
      {showIntro && (
      <section className="of-hero">
        <span className="of-diagonal" aria-hidden="true"></span>
        <div className="container of-hero-grid">
          <div className="of-copy">
            <span className="of-badge reveal">{offer.badge}</span>
            <p className="of-eyebrow reveal">{offer.eyebrow}</p>
            <h2 className="of-title reveal">
              {offer.titleTop}
              <br />
              <span>{offer.titleGold}</span>
            </h2>
            <p className="of-lead reveal">
              <strong>{offer.leadBold}</strong> {offer.lead}
            </p>
            <ul className="of-checklist reveal">
              {offer.checklist.map((item) => (
                <li key={item}>
                  <CheckCircle /> {item}
                </li>
              ))}
            </ul>
<Link to="/contact" className="btn of-btn-gold of-quote reveal">
              Ask for a quote <Icon name="arrow" size={16} />
            </Link>
          </div>
          <PhoneAd />
        </div>
      </section>
      )}

      <section className="of-pricing">
        {!showIntro && (
          <div className="container of-pricing-head reveal">
            <span className="of-badge">{offer.badge}</span>
            <h2 className="of-pricing-title">
              Starter packages for <span>local businesses.</span>
            </h2>
          </div>
        )}
        <div className="container">
          <div className="of-cards">
            {starterPackages.map((pkg) => (
              <PriceCard pkg={pkg} key={pkg.name} />
            ))}
          </div>

          <div className="of-notes">
            {offer.notes.map((note, index) => (
              <p className="of-note" key={index}>
                <strong>{note.strong}</strong> {note.text}
              </p>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// Old /packages address now opens the home page at the packages
export default function Packages() {
  return <Navigate to="/#packages" replace />;
}
