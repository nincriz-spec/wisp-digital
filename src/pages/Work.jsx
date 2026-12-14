import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data.js";
import { ads, videos } from "../work.js";
import Icon from "../components/Icon.jsx";
import ProjectShowcase from "../components/Projects.jsx";
import { CtaBand, PageHero, SectionHead } from "../components/Sections.jsx";

// Placeholder tiles shown until real files are added
function EmptyTiles({ label, count = 3, tall = false }) {
  return (
    <div className={`wk-empty ${tall ? "is-tall" : ""}`}>
      {Array.from({ length: count }, (_, i) => (
        <div className="wk-empty-tile" key={i}>
          <Icon name={tall ? "play" : "ads"} size={22} />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

const PLACEHOLDER_ADS = [
  { src: "ph-1", title: "Ad designs", client: "Coming soon", icon: "ads" },
  { src: "ph-2", title: "Social media posts", client: "Coming soon", icon: "social" },
  { src: "ph-3", title: "Promo graphics", client: "Coming soon", icon: "design" },
  { src: "ph-4", title: "Brand visuals", client: "Coming soon", icon: "layers" },
  { src: "ph-5", title: "Story & reel covers", client: "Coming soon", icon: "video" },
];

// Ads & designs: 3D coverflow showcase (click the middle ad to enlarge)
function AdsShowcase() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const startX = useRef(null);
  // Until real ads are added, show branded "coming soon" cards that still slide
  const items = ads.length > 0 ? ads : PLACEHOLDER_ADS;
  const isDemo = ads.length === 0;
  const count = items.length;
  const go = (n) => setActive(((n % count) + count) % count);

  // Gentle auto-play
  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (count < 2 || paused || open || reduce) return undefined;
    const t = setTimeout(() => go(active + 1), 4500);
    return () => clearTimeout(t);
  }, [active, paused, open, count]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keyboard in the enlarged view
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") go(active + 1);
      if (e.key === "ArrowLeft") go(active - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, active]); // eslint-disable-line react-hooks/exhaustive-deps

  const offsetOf = (i) => {
    let d = i - active;
    if (d > count / 2) d -= count;
    if (d < -count / 2) d += count;
    return d;
  };

  const onDown = (e) => { startX.current = e.clientX; };
  const onUp = (e) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
  };

  const item = items[active];
  return (
    <div className="wk-flow" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="wk-flow-stage" onPointerDown={onDown} onPointerUp={onUp}>
        {items.map((ad, i) => {
          const d = offsetOf(i);
          const abs = Math.abs(d);
          if (abs > 3) return null;
          return (
            <button
              type="button"
              key={ad.src}
              className={`wk-flow-card ${d === 0 ? "is-center" : ""}`}
              style={{
                transform: `translateX(calc(-50% + ${d * 62}%)) translateZ(${-abs * 120}px) rotateY(${-d * 28}deg) scale(${1 - abs * 0.12})`,
                zIndex: 10 - abs,
                opacity: abs > 2 ? 0 : 1 - abs * 0.22,
              }}
              onClick={() => (d === 0 ? !isDemo && setOpen(true) : go(i))}
              aria-label={d === 0 ? `Enlarge ${ad.title || "design"}` : `Show ${ad.title || "design"}`}
              tabIndex={abs > 1 ? -1 : 0}
            >
              {isDemo ? (
                <span className="wk-flow-ph">
                  <span className="wk-flow-ph-icon"><Icon name={ad.icon} size={30} /></span>
                  <strong>{ad.title}</strong>
                  <small>Coming soon</small>
                </span>
              ) : (
                <img src={ad.src} alt={ad.title || "Ad design"} draggable="false" loading="lazy" />
              )}
              {d === 0 && !isDemo && <span className="wk-flow-zoom" aria-hidden="true"><Icon name="plus" size={18} /></span>}
            </button>
          );
        })}
      </div>

      <div className="wk-flow-bar">
        <button type="button" className="wk-nav is-prev" aria-label="Previous design" onClick={() => go(active - 1)}><Icon name="chevron" size={20} /></button>
        <div className="wk-flow-caption" aria-live="polite">
          {item.client && <small>{item.client}</small>}
          <strong>{item.title || "Ad design"}</strong>
          <span className="wk-flow-count">{String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
        </div>
        <button type="button" className="wk-nav" aria-label="Next design" onClick={() => go(active + 1)}><Icon name="chevron" size={20} /></button>
      </div>

      {!isDemo && <div className="wk-flow-thumbs">
        {items.map((ad, i) => (
          <button type="button" key={ad.src} className={`wk-thumb ${i === active ? "is-active" : ""}`} onClick={() => go(i)} aria-label={`Show ${ad.title || `design ${i + 1}`}`}>
            <img src={ad.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>}

      {open && !isDemo && (
        <div className="wk-lightbox" role="dialog" aria-modal="true" aria-label={item.title || "Ad design"} onClick={() => setOpen(false)}>
          <button type="button" className="wk-lb-close" aria-label="Close" onClick={() => setOpen(false)}><Icon name="plus" size={22} /></button>
          {count > 1 && (
            <button type="button" className="wk-lb-arrow is-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(active - 1); }}>
              <Icon name="chevron" size={22} />
            </button>
          )}
          <figure className="wk-lb-figure" onClick={(e) => e.stopPropagation()}>
            <img src={item.src} alt={item.title || "Ad design"} />
            {(item.title || item.client) && (
              <figcaption>{item.client && <small>{item.client}</small>} {item.title}</figcaption>
            )}
          </figure>
          {count > 1 && (
            <button type="button" className="wk-lb-arrow" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(active + 1); }}>
              <Icon name="chevron" size={22} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// Small social icons for video stats
const StatIcon = ({ type }) => {
  const paths = {
    views: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
    reacts: <path d="M12 21s-7.5-4.6-9.5-9.2C1 8.2 3.4 4.5 7.1 4.5c2.1 0 3.6 1.1 4.9 2.9 1.3-1.8 2.8-2.9 4.9-2.9 3.7 0 6.1 3.7 4.6 7.3C19.5 16.4 12 21 12 21z" />,
    comments: <path d="M21 12a8.5 8.5 0 0 1-12.3 7.6L3 21l1.5-5.2A8.5 8.5 0 1 1 21 12z" />,
    shares: <><path d="M14 4l7 7-7 7" /><path d="M21 11H11a8 8 0 0 0-8 8" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill={type === "reacts" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[type]}
    </svg>
  );
};

const STAT_LABELS = { views: "views", reacts: "reacts", comments: "comments", shares: "shares" };

const PLACEHOLDER_VIDEOS = [
  { src: "pv-1", title: "Brand reels", client: "Coming soon", icon: "video" },
  { src: "pv-2", title: "Product videos", client: "Coming soon", icon: "play" },
  { src: "pv-3", title: "Vlogs", client: "Coming soon", icon: "social" },
  { src: "pv-4", title: "Stories", client: "Coming soon", icon: "mobile" },
];

// Videos & reels: statement section with a phone-framed featured reel
function ReelsStage() {
  const items = videos.length > 0 ? videos : PLACEHOLDER_VIDEOS;
  const isDemo = videos.length === 0;
  const count = items.length;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const startX = useRef(null);
  const go = (n) => {
    setPlaying(false);
    setActive(((n % count) + count) % count);
  };
  const item = items[active];
  const prev = items[(active - 1 + count) % count];
  const next = items[(active + 1) % count];

  const onDown = (e) => { startX.current = e.clientX; };
  const onUp = (e) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
  };

  const Face = ({ v, big }) =>
    isDemo ? (
      <span className="rl-ph">
        <span className="rl-ph-icon"><Icon name={v.icon} size={big ? 30 : 22} /></span>
        <strong>{v.title}</strong>
        <small>Coming soon</small>
      </span>
    ) : v.poster ? (
      <img src={v.poster} alt="" loading="lazy" draggable="false" />
    ) : (
      <video src={v.src} muted preload="metadata" playsInline />
    );

  return (
    <section className="rl" id="videos">
      <div className="rl-marquee" aria-hidden="true">
        <div className="rl-marquee-track">
          {Array.from({ length: 2 }, (_, k) => (
            <span key={k}>REELS <i>✦</i> VLOGS <i>✦</i> STORIES <i>✦</i> CONTENT <i>✦</i>&nbsp;</span>
          ))}
        </div>
      </div>
      <span className="rl-glow" aria-hidden="true"></span>

      <div className="container rl-grid">
        <div className="rl-copy reveal">
          <p className="rl-eyebrow">Videos &amp; reels</p>
          <h2 className="rl-title">
            Content that <span>moves</span> people.
          </h2>
          <p className="rl-lead">Scroll-stopping reels, vlogs and stories — shot, edited and posted to grow your brand.</p>
          <ul className="rl-tags">
            <li>Short-form reels</li>
            <li>Vlogs</li>
            <li>Stories</li>
            <li>Product videos</li>
          </ul>
        </div>

        <div className="rl-stage reveal" onPointerDown={onDown} onPointerUp={onUp}>
          {count > 1 && (
            <button type="button" className="rl-side is-left" onClick={() => go(active - 1)} aria-label={`Previous: ${prev.title || "video"}`}>
              <Face v={prev} />
            </button>
          )}
          {count > 1 && (
            <button type="button" className="rl-side is-right" onClick={() => go(active + 1)} aria-label={`Next: ${next.title || "video"}`}>
              <Face v={next} />
            </button>
          )}

          <div className="rl-phone" key={item.src}>
            <span className="rl-notch" aria-hidden="true"></span>
            <div className="rl-screen">
              {playing && !isDemo ? (
                <video src={item.src} poster={item.poster} controls autoPlay playsInline />
              ) : (
                <button
                  type="button"
                  className="rl-cover"
                  onClick={() => !isDemo && setPlaying(true)}
                  aria-label={isDemo ? item.title : `Play ${item.title || "video"}`}
                  disabled={isDemo}
                >
                  <Face v={item} big />
                  {!isDemo && <span className="rl-play"><Icon name="play" size={26} /></span>}
                  {!isDemo && (
                    <>
                      <span className="rl-social" aria-hidden="true">
                        {["reacts", "comments", "shares"].filter((k) => item[k]).map((k) => (
                          <span className="rl-social-item" key={k}>
                            <span className={`rl-social-icon is-${k}`}><StatIcon type={k} /></span>
                            {item[k]}
                          </span>
                        ))}
                      </span>
                      <span className="rl-overlay-text" aria-hidden="true">
                        {(item.handle || item.client) && <strong>@{(item.handle || item.client).replace(/^@/, "").replace(/\s+/g, "").toLowerCase()}</strong>}
                        {item.title && <span>{item.title}</span>}
                        {item.views && <small><StatIcon type="views" /> {item.views} views</small>}
                      </span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container rl-bar">
        <button type="button" className="wk-nav is-prev" aria-label="Previous video" onClick={() => go(active - 1)}><Icon name="chevron" size={20} /></button>
        <div className="rl-caption" aria-live="polite">
          <small>{item.client}</small>
          <strong>{item.title || "Video"}</strong>
          {!isDemo && (
            <span className="rl-stats">
              {["views", "reacts", "comments", "shares"].filter((k) => item[k]).map((k) => (
                <span className="rl-stat" key={k} title={STAT_LABELS[k]}>
                  <StatIcon type={k} /> {item[k]} <em>{STAT_LABELS[k]}</em>
                </span>
              ))}
            </span>
          )}
        </div>
        {!isDemo && item.link && (
          <a className="rl-link" href={item.link} target="_blank" rel="noopener noreferrer">
            Watch on {item.platform || "social media"} <Icon name="arrow" size={14} />
          </a>
        )}
        <div className="rl-dots">
          {items.map((v, i) => (
            <button key={v.src} type="button" className={`rl-dot ${i === active ? "is-active" : ""}`} aria-label={`Show ${v.title || `video ${i + 1}`}`} onClick={() => go(i)} />
          ))}
        </div>
        <span className="rl-count">{String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
        <button type="button" className="wk-nav" aria-label="Next video" onClick={() => go(active + 1)}><Icon name="chevron" size={20} /></button>
      </div>
    </section>
  );
}

export default function Work() {
  const tabs = [
    { id: "websites", label: "Websites & shops", icon: "website" },
    { id: "ads", label: "Ads & designs", icon: "ads" },
    { id: "videos", label: "Videos & reels", icon: "video" },
  ];
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Projects we're"
        highlight="proud of."
        text="Websites, ad designs and videos we've created for our clients."
      />

      <div className="container">
        <nav className="service-tabs svc-tabs wk-tabs" aria-label="Work categories">
          {tabs.map((t) => (
            <Link key={t.id} to={`/work#${t.id}`} className="service-tab">
              <Icon name={t.icon} size={16} /> {t.label}
            </Link>
          ))}
        </nav>
      </div>

      <section className="section section-tight" id="websites">
        <div className="container">
          <SectionHead eyebrow="Websites & shops" title="Sites we've" highlight="launched." />
          {projects.length > 0 ? <ProjectShowcase /> : <EmptyTiles label="Websites coming soon" />}
        </div>
      </section>

      <section className="section section-cream" id="ads">
        <div className="container">
          <SectionHead eyebrow="Ads & designs" title="Visuals that" highlight="stop the scroll." />
          <AdsShowcase />
        </div>
      </section>

      <ReelsStage />

      <CtaBand title="Your project could be" highlight="next." />
    </>
  );
}
