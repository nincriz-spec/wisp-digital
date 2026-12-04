import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { features, heroImage, quickLinks, quoteOptions } from "../data.js";
import Icon from "./Icon.jsx";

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

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow reveal">Websites · Software · Marketing</p>

          <h1 className="hero-title reveal">
            Websites That <span className="gold">Impress.</span>
            <br />
            Brands That <span className="gold">Rise.</span>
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

        <div className="hero-visual reveal">
          {heroImage ? (
            <img className="hero-photo" src={heroImage} alt="The Wisp Digital team at work" />
          ) : (
            <DeviceMockup />
          )}

          <nav className="quick-links" aria-label="Quick links">
            {quickLinks.map((link) => (
              <Link key={link.label} to={link.to} className="quick-link">
                <span className="quick-icon"><Icon name={link.icon} size={16} /></span>
                <span>{link.label}</span>
                <Icon name="chevron" size={14} className="quick-chevron" />
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="container">
        <QuoteBar />

        <ul className="feature-strip reveal">
          {features.map((feature) => (
            <li className="feature" key={feature.title}>
              <span className="feature-icon"><Icon name={feature.icon} size={20} /></span>
              <span>
                <span className="feature-title">{feature.title}</span>
                <span className="feature-text">{feature.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
