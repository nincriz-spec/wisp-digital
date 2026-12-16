import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data.js";
import { ads, videos } from "../work.js";
import Icon from "../components/Icon.jsx";
import { Ghost, Pill, Statement, StudioCta, StudioHead, VideoStage, WorkStack } from "../components/Studio.jsx";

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

export default function Work() {
  const tabs = [
    { id: "websites", label: "Websites & shops", icon: "website" },
    { id: "ads", label: "Ads & designs", icon: "ads" },
    { id: "videos", label: "Videos & reels", icon: "video" },
  ].filter((t) => t.id !== "ads" || ads.length > 0);

  return (
    <>
      <Statement
        chip="Our work"
        top="Projects"
        bottom="we're"
        gold="proud of."
        text="Websites, ad designs and videos we've created for our clients."
      >
        <Pill large />
        <Ghost href="#videos">Watch our reels</Ghost>
      </Statement>

      <div className="container">
        <nav className="st-tabs st-tabs-links" aria-label="Work categories">
          {tabs.map((t) => (
            <a key={t.id} href={`#${t.id}`} className="st-tab">
              <Icon name={t.icon} size={15} /> {t.label}
            </a>
          ))}
        </nav>
      </div>

      <section className="st-sec st-work" id="websites">
        <div className="container">
          <StudioHead chip="Websites & shops" title="Sites we've" gold="launched." />
          {projects.length > 0 ? <WorkStack withAds={false} withVideos={false} /> : <EmptyTiles label="Websites coming soon" />}
        </div>
      </section>

      {ads.length > 0 && (
        <section className="st-sec st-ads" id="ads">
          <div className="container">
            <StudioHead chip="Ads & designs" title="Visuals that" gold="stop the scroll." />
            <AdsShowcase />
          </div>
        </section>
      )}

      <section className="st-sec st-work st-reels">
        <div className="container">
          <StudioHead chip="Videos & reels" title="Content that moves" gold="people." text="Keep scrolling: the reels slide by. Tap the middle one to play it." />
          <VideoStage number="01" standalone />
        </div>
      </section>

      <StudioCta />
    </>
  );
}
