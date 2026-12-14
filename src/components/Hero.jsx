import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { features, heroImage, quickLinks, quoteOptions } from "../data.js";
import Icon from "./Icon.jsx";
import { offer } from "../offer.js";
import { PhoneAd } from "../pages/Packages.jsx";

// Small decorative pieces (hidden from screen readers)
export function Sparkle({ className = "" }) {
  return (
    <svg className={`sparkle ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0c.9 6.2 5.8 11.1 12 12-6.2.9-11.1 5.8-12 12-.9-6.2-5.8-11.1-12-12C6.2 11.1 11.1 6.2 12 0z" />
    </svg>
  );
}

export function Cloud({ className = "" }) {
  return (
    <svg className={`cloud ${className}`} viewBox="0 0 120 60" aria-hidden="true">
      <path d="M30 56a22 22 0 0 1-2-43.9A28 28 0 0 1 81 12a20 20 0 0 1 20 22 11 11 0 0 1-1 22z" />
    </svg>
  );
}

function DeviceMockup() {
  return (
    <div className="devices" aria-hidden="true">
      <div className="laptop">
        <div className="laptop-screen">
          <div className="ms-nav">
            <span className="ms-logo"></span>
            <span className="ms-links"><i></i><i></i><i></i></span>
            <span className="ms-btn"></span>
          </div>
          <div className="ms-hero">
            <div className="ms-copy">
              <p className="ms-eyebrow">YOUR BRAND</p>
              <p className="ms-title">Beautifully <em>online.</em></p>
              <span className="ms-line"></span>
              <span className="ms-line short"></span>
              <span className="ms-cta"></span>
            </div>
            <div className="ms-image"></div>
          </div>
          <div className="ms-cards"><i></i><i></i><i></i></div>
        </div>
        <div className="laptop-base"></div>
      </div>

      <div className="phone">
        <div className="phone-notch"></div>
        <div className="phone-screen">
          <span className="ph-image"></span>
          <p className="ph-title">New <em>collection</em></p>
          <span className="ph-line"></span>
          <span className="ph-line short"></span>
          <span className="ph-btn"></span>
        </div>
      </div>
    </div>
  );
}

function QuoteBar() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    projectType: quoteOptions.projectType[0],
    service: quoteOptions.service[0],
    timeline: quoteOptions.timeline[0],
  });

  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    // Open the Contact page with the choices pre-filled in the form
    navigate("/contact", { state: { quote: { ...form } } });
  };

  const fields = [
    { key: "projectType", label: "Project type", icon: "layers" },
    { key: "service", label: "Service", icon: "website" },
    { key: "timeline", label: "Timeline", icon: "clock" },
  ];

  return (
    <form className="quote-bar reveal" onSubmit={submit} aria-label="Get a quote">
      {fields.map((field) => (
        <label className="quote-field" key={field.key}>
          <span className="quote-icon"><Icon name={field.icon} size={18} /></span>
          <span className="quote-text">
            <span className="quote-label">{field.label}</span>
            <select value={form[field.key]} onChange={update(field.key)}>
              {quoteOptions[field.key].map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </span>
        </label>
      ))}
      <button type="submit" className="btn btn-navy quote-submit">
        Get a quote <Icon name="arrow" size={16} />
      </button>
    </form>
  );
}

// Scrolling ribbon of what we do
const ribbonWords = ["Websites", "Software systems", "Ad creatives", "Social media", "Marketing", "Reels & vlogs", "Branding"];

export function Ribbon() {
  const row = (hidden) => (
    <div className="ribbon-row" aria-hidden={hidden || undefined}>
      {ribbonWords.map((word) => (
        <span className="ribbon-item" key={word}>
          {word} <Sparkle className="ribbon-star" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="ribbon" role="presentation">
      <div className="ribbon-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

const SLIDE_COUNT = 2;
const SLIDE_TIME = 8000; // milliseconds per slide

export default function Hero() {
  const checks = ["Written quote before we start", "You approve every design", "Clients in the Philippines & abroad"];
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce) return undefined;
    const timer = setTimeout(() => setSlide((s) => (s + 1) % SLIDE_COUNT), SLIDE_TIME);
    return () => clearTimeout(timer);
  }, [slide, paused]);

  const go = (n) => setSlide((n + SLIDE_COUNT) % SLIDE_COUNT);

  return (
    <section
      className="hero hero-v3"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span className="hero-beam hero-beam-1" aria-hidden="true"></span>
      <span className="hero-beam hero-beam-2" aria-hidden="true"></span>

      <div className="container hero-slides">
        {/* Slide 1 */}
        <div className={`hero-slide hero-grid ${slide === 0 ? "is-active" : ""}`} aria-hidden={slide !== 0} aria-roledescription="slide" aria-label="1 of 2">
          <div className="hero-copy">
            <p className="hero-badge">Websites · Social media · Ads · Content</p>
            <h1 className="hero-title">
              Websites That Impress. <span className="hero-gold">Brands That Rise.</span>
            </h1>
            <p className="hero-lead">
              One creative team for your website, social media, ads and content, with clear prices and no surprises.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn hero-btn-gold" tabIndex={slide === 0 ? 0 : -1}>
                Get a Free Quote <Icon name="arrow" size={18} />
              </Link>
              <Link to="/work" className="btn hero-btn-line" tabIndex={slide === 0 ? 0 : -1}>
                See Our Work
              </Link>
            </div>
            <ul className="hero-checks">
              {checks.map((item) => (
                <li key={item}>
                  <span className="hero-check" aria-hidden="true"><Icon name="check" size={13} /></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-phones">
            <img
              src="/brand/hero-phones.webp"
              alt="Websites and pages we've built: iTravel, a Facebook page for Don Isabelo Cakes, and the Offbeatz online shop"
              width="1200"
              height="1005"
            />
            <div className="hero-note hero-note-inquiry" aria-hidden="true">
              <span className="hero-note-icon is-blue"><Icon name="chat" size={18} /></span>
              <span><strong>New inquiry</strong><small>Just now</small></span>
            </div>
            <div className="hero-note hero-note-launch" aria-hidden="true">
              <span className="hero-note-icon is-green"><Icon name="check" size={18} /></span>
              <span><strong>Website launched</strong><small>Fast · Mobile-ready</small></span>
            </div>
          </div>
        </div>

        {/* Slide 2: starter packages */}
        <div className={`hero-slide hero-grid ${slide === 1 ? "is-active" : ""}`} aria-hidden={slide !== 1} aria-roledescription="slide" aria-label="2 of 2">
          <div className="hero-copy">
            <p className="hero-badge">{offer.badge}</p>
            <h2 className="hero-title">
              {offer.titleTop} <span className="hero-gold">{offer.titleGold}</span>
            </h2>
            <p className="hero-lead">
              <strong>{offer.leadBold}</strong> {offer.lead}
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn hero-btn-gold" tabIndex={slide === 1 ? 0 : -1}>
                Get a Free Quote <Icon name="arrow" size={18} />
              </Link>
              <Link to="/#packages" className="btn hero-btn-line" tabIndex={slide === 1 ? 0 : -1}>
                See Packages
              </Link>
            </div>
            <ul className="hero-checks">
              {offer.checklist.map((item) => (
                <li key={item}>
                  <span className="hero-check" aria-hidden="true"><Icon name="check" size={13} /></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-offer-visual">
            <PhoneAd />
          </div>
        </div>

        {/* Controls */}
        <div className="hero-controls">
          <button type="button" className="hero-arrow" aria-label="Previous slide" onClick={() => go(slide - 1)}>
            <Icon name="chevron" size={18} />
          </button>
          <div className="hero-dots">
            {Array.from({ length: SLIDE_COUNT }, (_, i) => (
              <button
                key={i}
                type="button"
                className={`hero-dot ${slide === i ? "is-active" : ""}`}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={slide === i}
                onClick={() => go(i)}
              >
                {slide === i && !paused && <span className="hero-dot-fill" key={slide} style={{ animationDuration: `${SLIDE_TIME}ms` }}></span>}
              </button>
            ))}
          </div>
          <button type="button" className="hero-arrow hero-arrow-next" aria-label="Next slide" onClick={() => go(slide + 1)}>
            <Icon name="chevron" size={18} />
          </button>
        </div>
      </div>

      <Ribbon />
    </section>
  );
}
