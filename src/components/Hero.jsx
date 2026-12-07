import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { features, heroImage, quickLinks, quoteOptions } from "../data.js";
import Icon from "./Icon.jsx";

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

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-sky" aria-hidden="true">
        <Sparkle className="sp sp-1" />
        <Sparkle className="sp sp-2" />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-badge reveal">
            <span className="pulse-dot"></span> Websites · Software · Marketing
          </p>

          <h1 className="hero-title reveal">
            Websites That <span className="pop pop-sun">Impress.</span>
            <br />
            Brands That <span className="pop pop-sky">Rise.</span>
          </h1>

          <p className="hero-lead reveal">
            Websites, custom software systems, ads and social media — crafted by one
            creative tech team for businesses that want to stand out.
          </p>

          <div className="hero-actions reveal">
            <Link to="/contact" className="btn btn-navy">
              Start a project <Icon name="chevron" size={16} />
            </Link>
            <Link to="/services" className="btn btn-outline">
              Explore services <Icon name="chevron" size={16} />
            </Link>
          </div>
        </div>

        <div className="hero-visual hv2 reveal" aria-hidden="true">
          <span className="hv2-grid"></span>
          <span className="hv2-ring hv2-ring-1"></span>
          <span className="hv2-ring hv2-ring-2"></span>
          <span className="hv2-ring hv2-ring-3"></span>
          <span className="hv2-glow"></span>
          <svg className="hv2-wisp" viewBox="0 0 300 200">
            <defs>
              <linearGradient id="wispGold" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#F3E2B8" stopOpacity="0" />
                <stop offset="0.35" stopColor="#F0D9A4" />
                <stop offset="0.7" stopColor="#DDB872" />
                <stop offset="1" stopColor="#C79D55" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path className="w1" d="M10 120 C 60 60, 110 160, 160 100 S 250 50, 290 90" />
            <path className="w2" d="M20 140 C 80 95, 120 175, 175 125 S 255 85, 285 115" />
            <path className="w3" d="M35 98 C 85 45, 135 130, 180 80 S 245 40, 275 62" />
            <circle className="wisp-dot" cx="160" cy="100" r="4" />
          </svg>

          <div className="hv2-card hv2-card-site">
            <div className="hv2-browser"><i></i><i></i><i></i><span>yourbrand.com</span></div>
            <div className="hv2-card-row">
              <span className="hv2-dot"><Icon name="check" size={13} /></span>
              <span>
                <strong>Website launched</strong>
                <small>Fast · Mobile-ready · SEO</small>
              </span>
            </div>
          </div>

          <div className="hv2-card hv2-card-stats">
            <small>Leads this month</small>
            <strong className="hv2-big">+128%</strong>
            <svg className="hv2-spark" viewBox="0 0 120 36" preserveAspectRatio="none">
              <path d="M0 30 C 15 28, 22 24, 34 25 S 55 14, 68 16 S 92 6, 120 3" />
            </svg>
          </div>

          <div className="hv2-card hv2-card-sys">
            <span className="hv2-dot"><Icon name="code" size={13} /></span>
            <span>
              <strong>Business system</strong>
              <span className="hv2-chips"><em>Bookings</em><em>Records</em><em>Staff</em></span>
            </span>
          </div>
        </div>
      </div>

      <div className="container">
        <QuoteBar />

      </div>

      <Ribbon />
    </section>
  );
}
