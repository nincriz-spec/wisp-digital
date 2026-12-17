import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";
import HaloArt from "./HaloArt.jsx";
import { offer } from "../offer.js";
import { PhoneAd } from "../pages/Packages.jsx";
import { Ghost, MARK, Pill, Star, OrbitDot } from "./Studio.jsx";

// Small decorative pieces (kept for older pages)
export function Sparkle({ className = "" }) {
  return (
    <svg className={`sparkle ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0c.9 6.2 5.8 11.1 12 12-6.2.9-11.1 5.8-12 12-.9-6.2-5.8-11.1-12-12C6.2 11.1 11.1 6.2 12 0z" />
    </svg>
  );
}

const SLIDE_TIME = 8000; // milliseconds per slide
const SLIDES = 3;

export default function Hero() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce) return undefined;
    const timer = setTimeout(() => setSlide((s) => (s + 1) % SLIDES), SLIDE_TIME);
    return () => clearTimeout(timer);
  }, [slide, paused]);

  const go = (n) => setSlide((n + SLIDES) % SLIDES);
  const tab = (i) => (slide === i ? 0 : -1);
  const slideProps = (i) => ({
    className: `st-slide st-slide-${i + 1} ${slide === i ? "is-active" : ""}`,
    "aria-hidden": slide !== i,
    "aria-roledescription": "slide",
    "aria-label": `${i + 1} of ${SLIDES}`,
  });

  return (
    <section
      className={`st-hero is-s${slide + 1}`}
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span className="st-glow st-glow-a" aria-hidden="true"></span>
      <span className="st-glow st-glow-b" aria-hidden="true"></span>
      <span className="st-grain" aria-hidden="true"></span>

      <div className="container st-slides">
        {/* Slide 1: statement */}
        <div {...slideProps(0)}>
          <HaloArt kind="fire" className="ha-hero" />
          <h1 className="st-big st-hero-title">
            <span className="st-line">Look Premium</span>
            <span className="st-line st-line-2">
              <span>Grow</span>
              <OrbitDot />
              <span className="st-gold">Faster</span>
            </span>
          </h1>
          <div className="st-statement-row">
            <div className="st-lede-box">
              <span className="st-stars" aria-hidden="true"><Star /><Star /><Star /><Star /><Star /></span>
              <strong>Effortlessly elevated.</strong>
              <p className="st-lede">Websites, software, ads, marketing and content, crafted by one small team that gives your brand full attention.</p>
            </div>
            <div className="st-actions">
              <Pill large />
              <Ghost to="/work">See Our Work</Ghost>
            </div>
          </div>
        </div>

        {/* Slide 2: websites */}
        <div {...slideProps(1)}>
          <div className="st-split">
            <div>
              <p className="st-kicker"><Star /> Websites · Social media · Ads · Content</p>
              <h2 className="st-slide-title">
                Websites that impress. <span className="st-gold">Brands that rise.</span>
              </h2>
              <p className="st-lede">One creative team for your website, social media, ads and content, with a clear plan and no surprises.</p>
              <div className="st-actions">
                <Link to="/contact" className="st-pill is-lg" tabIndex={tab(1)}>
                  <span>Get a Free Quote</span><i><Icon name="arrow" size={18} /></i>
                </Link>
                <Link to="/work" className="st-ghost" tabIndex={tab(1)}>See Our Work</Link>
              </div>
            </div>
            <div className="st-phones">
              <img
                src="/brand/hero-phones.webp"
                alt="Websites and pages we've built: iTravel, a Facebook page for Don Isabelo Cakes, and the Offbeatz online shop"
                width="1200"
                height="1005"
              />
              <span className="st-note st-note-1" aria-hidden="true">
                <i><Icon name="chat" size={16} /></i>
                <span><strong>New inquiry</strong><small>Just now</small></span>
              </span>
              <span className="st-note st-note-2" aria-hidden="true">
                <i><Icon name="check" size={16} /></i>
                <span><strong>Website launched</strong><small>Fast · Mobile-ready</small></span>
              </span>
            </div>
          </div>
        </div>

        {/* Slide 3: founding offer */}
        <div {...slideProps(2)}>
          <div className="st-split">
            <div>
              <p className="st-kicker"><Star /> {offer.badge}</p>
              <h2 className="st-slide-title">
                {offer.titleTop} <span className="st-gold">{offer.titleGold}</span>
              </h2>
              <p className="st-lede"><strong>{offer.leadBold}</strong> {offer.lead}</p>
              <ul className="st-checks">
                {offer.checklist.map((item) => (
                  <li key={item}><i><Icon name="check" size={12} /></i>{item}</li>
                ))}
              </ul>
              <div className="st-actions">
                <Link to="/contact" className="st-pill is-lg" tabIndex={tab(2)}>
                  <span>Get a Free Quote</span><i><Icon name="arrow" size={18} /></i>
                </Link>
                <Link to="/#packages" className="st-ghost" tabIndex={tab(2)}>See Packages</Link>
              </div>
            </div>
            <div className="st-offer-visual">
              <PhoneAd />
            </div>
          </div>
        </div>
      </div>

      {/* Slide controls */}
      <div className="container st-controls">
        <span className="st-count"><b>{String(slide + 1).padStart(2, "0")}</b> / {String(SLIDES).padStart(2, "0")}</span>
        <div className="st-bars">
          {Array.from({ length: SLIDES }, (_, i) => (
            <button
              key={i}
              type="button"
              className={`st-bar ${slide === i ? "is-active" : ""} ${i < slide ? "is-done" : ""}`}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={slide === i}
              onClick={() => go(i)}
            >
              {slide === i && <i key={slide} style={{ animationDuration: `${SLIDE_TIME}ms`, animationPlayState: paused ? "paused" : "running" }}></i>}
            </button>
          ))}
        </div>
        <div className="st-arrows-inline">
          <button type="button" aria-label="Previous slide" onClick={() => go(slide - 1)}>←</button>
          <button type="button" aria-label="Next slide" onClick={() => go(slide + 1)}>→</button>
        </div>
      </div>
    </section>
  );
}
