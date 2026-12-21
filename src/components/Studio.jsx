// Wisp Digital — "statement" building blocks for the new design.
// Shared by Home, Services, About, Work and Contact.
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { company, projects, services } from "../data.js";
import { ads, videos } from "../work.js";
import Icon from "./Icon.jsx";
import HaloArt from "./HaloArt.jsx";
import { Words } from "./Wow.jsx";

export const MARK = "/brand/wisp-mark-white.png";

// Small 4-point star used in labels
export function Star({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
    </svg>
  );
}

// Small gold orb with a dot circling it (used inside the big headlines)
export function OrbitDot() {
  return (
    <span className="st-orbit" aria-hidden="true">
      <span className="st-orbit-ball"></span>
      <span className="st-orbit-path"><i></i></span>
    </span>
  );
}

export function Arrow({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

// Cream pill button with a gold circle arrow
export function Pill({ to = "/contact", state, children = "Get a Free Quote", large = false, className = "" }) {
  return (
    <Link to={to} state={state} className={`st-pill ${large ? "is-lg" : ""} ${className}`}>
      <span>{children}</span>
      <i><Arrow size={large ? 18 : 15} /></i>
    </Link>
  );
}

export function Ghost({ to, href, children }) {
  if (href) return <a className="st-ghost" href={href}>{children}</a>;
  return <Link className="st-ghost" to={to}>{children}</Link>;
}

export function Chip({ children }) {
  return (
    <span className="st-chip">
      <Star /> {children}
    </span>
  );
}

// Centered section heading: chip + big title (last words in gold)
export function StudioHead({ chip, title, gold, text, left = false }) {
  return (
    <div className={`st-head reveal ${left ? "is-left" : ""}`}>
      <Chip>{chip}</Chip>
      <h2>
        <Words text={title} gold={gold} />
      </h2>
      {text && <p>{text}</p>}
    </div>
  );
}

// Page-top statement: huge two-line title with the Wisp mark
export function Statement({ chip, top, bottom, gold, text, children, art }) {
  const { pathname } = useLocation();
  // About page: moving gold clouds. Other pages: no big art (the headline has the small orb).
  const kind = art || (pathname.startsWith("/about") ? "cloud" : null);
  // Something to look at in the space above the gold word
  const aside = pathname === "/services" ? <ServiceConstellation /> : pathname === "/work" ? <WorkDeck /> : pathname === "/contact" ? <ReplyCard /> : null;
  return (
    <section className={`st-statement ${kind ? `has-art art-${kind}` : ""} ${aside ? "has-aside" : ""}`}>
      <span className="st-glow" aria-hidden="true"></span>
      <span className="st-grain" aria-hidden="true"></span>
      {kind && <HaloArt kind={kind} className="ha-statement" />}
      <div className="container st-statement-inner">
        <Chip>{chip}</Chip>
        <h1 className="st-big">
          <span className="st-line st-rise">{top}</span>
          <span className="st-line st-line-2 st-rise" style={{ animationDelay: "0.12s" }}>
            {bottom && <span>{bottom}</span>}
            <OrbitDot />
            <span className="st-gold">{gold}</span>
          </span>
        </h1>
        {aside && <div className="st-aside st-rise" style={{ animationDelay: "0.45s" }}>{aside}</div>}
        {(text || children) && (
          <div className="st-statement-row st-rise" style={{ animationDelay: "0.3s" }}>
            {text && <p className="st-lede">{text}</p>}
            {children && <div className="st-actions">{children}</div>}
          </div>
        )}
      </div>
    </section>
  );
}

// Running line of what we offer
const OFFER_WORDS = ["Websites", "Software systems", "Ad creatives", "Social media", "Marketing", "Reels & vlogs", "Branding"];

export function Marquee({ words = OFFER_WORDS }) {
  const row = (hidden) => (
    <div className="st-marquee-row" aria-hidden={hidden || undefined}>
      {words.map((word) => (
        <span key={word}>
          {word}
          <i><Star size={18} /></i>
        </span>
      ))}
    </div>
  );
  return (
    <div className="st-marquee" role="presentation">
      <div className="st-marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

// Thin gold line drawings for each service
const ART_STROKE = { fill: "none", stroke: "currentColor", strokeWidth: 1.1, strokeLinejoin: "round" };
const DASH = { strokeDasharray: "3 3", opacity: 0.55 };
export function ServiceArt({ id }) {
  const art = {
    websites: (
      <>
        <path d="M60 22l44 25-44 25-44-25z" />
        <path d="M16 47v14l44 25 44-25V47" />
        <path d="M60 72v14" style={DASH} />
        <path d="M32 46l28 16 28-16" style={DASH} />
        <circle cx="34" cy="40" r="1.6" />
        <circle cx="40" cy="37" r="1.6" />
      </>
    ),
    software: (
      <>
        <path d="M60 20l40 22-40 22-40-22z" />
        <path d="M20 56l40 22 40-22" />
        <path d="M20 70l40 22 40-22" />
        <path d="M20 42v28M100 42v28M60 64v28" style={DASH} />
      </>
    ),
    ads: (
      <>
        <circle cx="60" cy="60" r="42" />
        <path d="M60 36l22 12v24L60 84 38 72V48z" />
        <path d="M38 48l22 12 22-12M60 60v24" style={DASH} />
        <path d="M18 60h84M60 18v84" style={DASH} />
      </>
    ),
    marketing: (
      <>
        <ellipse cx="60" cy="80" rx="42" ry="18" />
        <ellipse cx="60" cy="80" rx="26" ry="11" style={DASH} />
        <path d="M60 80V24" />
        <path d="M60 24l24 10-24 10" />
        <path d="M28 72l16-14 14 8 22-22" style={DASH} />
      </>
    ),
    content: (
      <>
        <rect x="38" y="14" width="44" height="88" rx="9" />
        <path d="M53 50v20l17-10z" />
        <path d="M38 28h44M38 88h44" style={DASH} />
        <path d="M92 40c8 8 8 32 0 40M100 32c13 14 13 42 0 56" style={DASH} />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 120 120" {...ART_STROKE} aria-hidden="true">
      {art[id] || art.websites}
    </svg>
  );
}

export function ServiceGrid() {
  return (
    <div className="st-svc">
      {services.map((service, i) => (
        <Link to={`/services/${service.id}`} className="st-svc-card reveal" key={service.id}>
          <span className="st-num">{String(i + 1).padStart(2, "0")}</span>
          <span className="st-svc-art"><ServiceArt id={service.id} /></span>
          <h3>{service.title}</h3>
          <p>{service.text}</p>
          <span className="st-more">Learn more →</span>
        </Link>
      ))}
    </div>
  );
}

// "Our ecosystem": everything connects to the studio
const ECO_ICONS = {
  search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></>,
  palette: <><path d="M12 3a9 9 0 100 18c1.2 0 1.6-1 1-2s0-2.4 1.4-2.4H17a4 4 0 004-4C21 7 17 3 12 3z" /><circle cx="7.5" cy="11" r="1" /><circle cx="10" cy="7" r="1" /><circle cx="15" cy="7.5" r="1" /></>,
  monitor: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
  code: <path d="M9 7l-5 5 5 5M15 7l5 5-5 5M13 5l-2 14" />,
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  spark: <path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z" />,
};
const ECO_NODES = [
  { icon: "search", label: "Strategy", x: 50, y: 13 },
  { icon: "target", label: "Marketing", x: 80, y: 24 },
  { icon: "palette", label: "Design", x: 86, y: 55 },
  { icon: "monitor", label: "Websites", x: 74, y: 84 },
  { icon: "code", label: "Software", x: 50, y: 92 },
  { icon: "bolt", label: "Ads", x: 26, y: 84 },
  { icon: "spark", label: "Content", x: 14, y: 55 },
];

export function Ecosystem() {
  const [on, setOn] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;
    const t = setInterval(() => setOn((n) => (n + 1) % ECO_NODES.length), 1500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="st-net reveal">
      <svg className="st-net-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {ECO_NODES.map((n, i) => (
          <line key={n.label} className={i === on ? "is-on" : ""} x1="50" y1="50" x2={n.x} y2={n.y} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <div className="st-hub">
        <img src={MARK} alt="" width="480" height="259" />
        <b>Wisp<br />Digital</b>
      </div>
      {ECO_NODES.map((n, i) => (
        <div key={n.label} className={`st-node ${i === on ? "is-on" : ""}`} style={{ left: `${n.x}%`, top: `${n.y}%` }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {ECO_ICONS[n.icon]}
          </svg>
          <span>{n.label}</span>
        </div>
      ))}
    </div>
  );
}

// Social stat icons
export function StatIcon({ type, size = 16 }) {
  const paths = {
    views: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
    reacts: <path d="M12 21s-7.5-4.6-9.5-9.2C1 8.2 3.4 4.5 7.1 4.5c2.1 0 3.6 1.1 4.9 2.9 1.3-1.8 2.8-2.9 4.9-2.9 3.7 0 6.1 3.7 4.6 7.3C19.5 16.4 12 21 12 21z" />,
    comments: <path d="M21 12a8.5 8.5 0 0 1-12.3 7.6L3 21l1.5-5.2A8.5 8.5 0 1 1 21 12z" />,
    shares: <><path d="M14 4l7 7-7 7" /><path d="M21 11H11a8 8 0 0 0-8 8" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={type === "reacts" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[type]}
    </svg>
  );
}

const handleOf = (v) => (v.handle || v.client || "").replace(/^@/, "").replace(/\s+/g, "").toLowerCase();
const STAT_KEYS = ["views", "reacts", "comments", "shares"];
const VIDEO_PLACEHOLDERS = [
  { src: "pv-1", title: "Brand reels", client: "Coming soon" },
  { src: "pv-2", title: "Product videos", client: "Coming soon" },
  { src: "pv-3", title: "Vlogs", client: "Coming soon" },
  { src: "pv-4", title: "Stories", client: "Coming soon" },
];


// "510K" / "1.6K" / "1,200" -> number
const toNum = (s) => {
  if (s === undefined || s === null || s === "") return 0;
  const m = String(s).replace(/,/g, "").trim().match(/^([\d.]+)\s*([kKmM]?)/);
  if (!m) return 0;
  const n = parseFloat(m[1]);
  return m[2].toLowerCase() === "m" ? n * 1e6 : m[2].toLowerCase() === "k" ? n * 1e3 : n;
};
// 523400 -> "523K"
const short = (n) => {
  if (n >= 1e6) return `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, "")}M`;
  if (n >= 1e4) return `${Math.floor(n / 1e3)}K`;
  if (n >= 1e3) return `${Math.floor(n / 100) / 10}K`;
  return String(Math.round(n));
};
// What we do for every video (shown as steps)
const VIDEO_STEPS = ["Idea", "Script", "Shoot", "Edit", "Post"];
// Lines that rotate inside the videos card
const VIDEO_PITCH = [
  "Hooks in the first 3 seconds, made to stop the scroll.",
  "We plan, shoot, edit and post. You just approve.",
  "Every video is cut for Facebook, Instagram and TikTok.",
  "Captions on every reel, because many people watch on mute.",
  "These are real numbers from real client pages.",
];

// Videos & reels: the card stays pinned while scrolling down moves the reels sideways
export function VideoStage({ number = "04", standalone = false }) {
  const items = videos.length > 0 ? videos : VIDEO_PLACEHOLDERS;
  const isDemo = videos.length === 0;
  const count = items.length;
  const wrapRef = useRef(null);
  const cardRef = useRef(null);
  const phoneRefs = useRef([]);
  const tickerRef = useRef(null);
  const barRef = useRef(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(-1);
  const activeRef = useRef(0);
  const [pitch, setPitch] = useState(0);

  // Totals from your videos list (only what you filled in)
  const totals = isDemo ? [] : [
    { k: "views", n: items.reduce((s, v) => s + toNum(v.views), 0), label: "views" },
    { k: "reacts", n: items.reduce((s, v) => s + toNum(v.reacts), 0), label: "reacts" },
    { k: "shares", n: items.reduce((s, v) => s + toNum(v.shares), 0), label: "shares" },
  ].filter((x) => x.n > 0);

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;
    const t = setInterval(() => setPitch((n) => (n + 1) % VIDEO_PITCH.length), 4200);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const wrap = wrapRef.current;
      const card = cardRef.current;
      if (!wrap || !card) return;
      const top = parseFloat(getComputedStyle(card).top) || 0;
      const total = Math.max(1, wrap.offsetHeight - card.offsetHeight);
      const prog = Math.min(1, Math.max(0, (top - wrap.getBoundingClientRect().top) / total));
      const f = prog * (count - 1);
      phoneRefs.current.forEach((p, i) => {
        if (!p) return;
        const d = i - f;
        const a = Math.abs(d);
        p.style.transform = `translate(-50%, -50%) translateX(${d * 62}%) translateZ(${-a * 140}px) rotateY(${-d * 22}deg) scale(${1 - Math.min(a, 2) * 0.1})`;
        p.style.opacity = a > 2.4 ? 0 : 1 - a * 0.22;
        p.style.zIndex = 100 - Math.round(a * 10);
        p.style.filter = `brightness(${1 - Math.min(a, 1.5) * 0.35})`;
        p.style.pointerEvents = a > 1.5 ? "none" : "auto";
      });
      if (tickerRef.current) tickerRef.current.style.transform = `translate(${-prog * 40}%, -50%)`;
      if (barRef.current) barRef.current.style.width = `${prog * 100}%`;
      const idx = Math.round(f);
      if (idx !== activeRef.current) {
        activeRef.current = idx;
        setActive(idx);
        setPlaying(-1);
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [count]);

  // Jump to a video by scrolling to its spot
  const goTo = (i) => {
    const n = Math.max(0, Math.min(count - 1, i));
    const wrap = wrapRef.current;
    const card = cardRef.current;
    const top = parseFloat(getComputedStyle(card).top) || 0;
    const start = wrap.getBoundingClientRect().top + window.scrollY - top;
    const total = wrap.offsetHeight - card.offsetHeight;
    window.scrollTo({ top: start + (count > 1 ? (total * n) / (count - 1) : 0) + 2, behavior: "smooth" });
  };

  const item = items[active] || items[0];

  return (
    <div className={`st-vwrap ${standalone ? "is-standalone" : ""}`} ref={wrapRef} style={{ "--vcount": count }} id="videos">
      <article className="st-vcard" ref={cardRef}>
        <div className="st-vtxt">
          <div>
            <span className="st-yr">{number} · Videos &amp; reels</span>
            <h3 className="st-vtitle">Content that <span className="st-gold">moves</span> people.</h3>
            {totals.length > 0 && (
              <div className="st-totals">
                <p className="st-totals-label">Our reels so far</p>
                <div className="st-totals-row">
                  {totals.map((x) => (
                    <span key={x.k}><strong>{short(x.n)}+</strong><em>{x.label}</em></span>
                  ))}
                  <span><strong>{String(count).padStart(2, "0")}</strong><em>videos</em></span>
                </div>
              </div>
            )}
            <p className="st-pitch" key={pitch}>
              <Star size={11} /> {VIDEO_PITCH[pitch]}
            </p>
            <div className="st-flowline">
              <p className="st-totals-label">From idea to posted, we handle it all</p>
              <ol>
                {VIDEO_STEPS.map((step, i) => (
                  <li key={step} className={i === pitch % VIDEO_STEPS.length ? "is-on" : ""}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div>
            <div className="st-now" aria-live="polite">
              <small>{item.client}</small>
              <strong>{item.title || "Video"}</strong>
              <div className="st-stats">
                {!isDemo && STAT_KEYS.filter((k) => item[k]).map((k) => (
                  <span key={k}><StatIcon type={k} size={15} /> {item[k]} <em>{k}</em></span>
                ))}
                {(isDemo || !STAT_KEYS.some((k) => item[k])) && <span className="st-dim">{isDemo ? "Coming soon" : "New release"}</span>}
              </div>
            </div>
            <div className="st-vbar">
              {!isDemo && item.link ? (
                <a className="st-watch" href={item.link} target="_blank" rel="noopener noreferrer">
                  Watch on {item.platform || "social media"} <Arrow size={13} />
                </a>
              ) : (
                <Link className="st-watch" to="/contact">Get a Free Quote <Arrow size={13} /></Link>
              )}
              <span className="st-count"><b>{String(active + 1).padStart(2, "0")}</b> / {String(count).padStart(2, "0")}</span>
            </div>
            <div className="st-prog"><i ref={barRef}></i></div>
          </div>
        </div>

        <div className="st-stage">
          <div className="st-ticker" ref={tickerRef} aria-hidden="true">
            Reels ✦ Ads ✦ Vlogs ✦ Stories ✦ Reels ✦ Ads ✦ Vlogs ✦ Stories ✦
          </div>
          {items.map((v, i) => (
            <div
              className="st-phone"
              key={v.src}
              ref={(el) => { phoneRefs.current[i] = el; }}
              onClick={() => (i === active ? !isDemo && setPlaying(i) : goTo(i))}
              role="button"
              tabIndex={i === active ? 0 : -1}
              aria-label={i === active ? `Play ${v.title || "video"}` : `Show ${v.title || "video"}`}
              onKeyDown={(e) => { if (e.key === "Enter" && i === active && !isDemo) setPlaying(i); }}
            >
              <div className="st-screen">
                <span className="st-island" aria-hidden="true"></span>
                {playing === i ? (
                  <video src={v.src} poster={v.poster} controls autoPlay playsInline />
                ) : (
                  <>
                    {isDemo ? (
                      <span className="st-ph">
                        <Icon name="video" size={26} />
                        <strong>{v.title}</strong>
                        <small>Coming soon</small>
                      </span>
                    ) : v.poster ? (
                      <img src={v.poster} alt="" loading="lazy" draggable="false" />
                    ) : (
                      <video src={`${v.src}#t=0.5`} muted preload="metadata" playsInline />
                    )}
                    {!isDemo && <span className="st-play" aria-hidden="true"><Icon name="play" size={20} /></span>}
                    {!isDemo && (
                      <span className="st-side" aria-hidden="true">
                        {["reacts", "comments", "shares"].filter((k) => v[k]).map((k) => (
                          <span key={k}><StatIcon type={k} size={20} />{v[k]}</span>
                        ))}
                      </span>
                    )}
                    {!isDemo && (
                      <span className="st-foot" aria-hidden="true">
                        {handleOf(v) && <b>@{handleOf(v)}</b>}
                        {v.title}
                        {v.views && <small><StatIcon type="views" size={12} /> {v.views} views</small>}
                      </span>
                    )}
                  </>
                )}
              </div>
            </div>
          ))}
          <div className="st-arrows">
            <button type="button" aria-label="Previous video" onClick={() => goTo(active - 1)}>←</button>
            <button type="button" aria-label="Next video" onClick={() => goTo(active + 1)}>→</button>
          </div>
        </div>
      </article>
    </div>
  );
}

// Cards that stack on top of each other while you scroll
const GRADS = ["st-g1", "st-g2", "st-g3"];

// Phone screenshots for the cinematic site cards. Add more by project title (lowercase, letters/numbers only).
// Use one screenshot, or two: [front phone, back phone].
const SITE_PHONES = {
  itravel: ["/work/sites/itravel-phone.jpg", "/work/sites/itravel-phone-2.jpg"],
};
// Optional logo images that replace the title on the cinematic site cards.
const SITE_LOGOS = {
  itravel: "/work/sites/itravel-logo.svg",
};
const siteKey = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9]/g, "");

export function WorkStack({ withAds = true, withVideos = true }) {
  const stackRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = stackRef.current;
      if (!root) return;
      const cards = [...root.querySelectorAll(".st-wcard, .st-vcard")];
      cards.forEach((card, i) => {
        if (!card.classList.contains("st-wcard")) return;
        const next = cards[i + 1];
        if (!next) { card.style.transform = ""; card.style.filter = ""; return; }
        const me = card.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, 1 - (next.getBoundingClientRect().top - me.top) / me.height));
        card.style.transform = `scale(${1 - p * 0.07})`;
        card.style.filter = `brightness(${1 - p * 0.45})`;
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <div className="st-stack" ref={stackRef}>
      {projects.map((p, i) => {
        const shots = [].concat(p.phone || SITE_PHONES[siteKey(p.title)] || []);
        const phone = shots[0];
        const phoneBack = shots[1] || shots[0];
        if (phone) {
          return (
            <article className="st-wcard st-cine" key={p.title}>
              <span className="st-cine-amb" style={{ backgroundImage: `url(${phone})` }} aria-hidden="true" />
              <span className="st-cine-wm" aria-hidden="true">{p.title}</span>
              <div className="st-cine-stage" aria-hidden="true">
                <span className="st-cine-ph is-back"><img src={phoneBack} alt="" loading="lazy" /><i /></span>
                <span className="st-cine-ph"><img src={phone} alt="" loading="lazy" /><i /></span>
              </div>
              <div className="st-cine-info">
                <span className="st-yr">{num()} · {p.category}</span>
                {SITE_LOGOS[siteKey(p.title)] ? (
                  <h3 className="st-cine-logo"><img src={SITE_LOGOS[siteKey(p.title)]} alt={p.title} /></h3>
                ) : (
                  <h3>{p.title}<em>.</em></h3>
                )}
                {p.headline && <p className="st-cine-quote">“{p.headline}”</p>}
                <p className="st-cine-text">{p.text}</p>
                <div className="st-cine-meta">
                  <span><small>We did</small>{p.did || "Design · Build"}</span>
                  {p.link && <span className="st-cine-live"><b /> Live</span>}
                  {p.link && (
                    <a className="st-cine-go" href={p.link} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.title}`}>
                      <Arrow size={15} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        }
        return (
        <article className="st-wcard" key={p.title}>
          <div className={`st-vis ${GRADS[i % GRADS.length]}`}>
            {p.image ? (
              <img className="st-shot" src={p.image} alt={p.title} loading="lazy" />
            ) : p.logo ? (
              <img src={p.logo} alt={p.title} loading="lazy" />
            ) : (
              <span className="st-wordmark">{p.title}</span>
            )}
          </div>
          <div className="st-info">
            <span className="st-yr">{num()} · {p.category}</span>
            <span className="st-orb" aria-hidden="true"></span>
            <div>
              <div className="st-cat">{p.category}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              {p.link && (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="st-cardlink">
                  Visit {p.category === "Online shop" ? "shop" : "website"} <Arrow size={12} />
                </a>
              )}
            </div>
          </div>
        </article>
        );
      })}

      {withAds && (
        <article className="st-wcard">
          <div className="st-vis st-g3">
            <div className="st-tiles">
              {(ads.length > 0 ? ads.slice(0, 6) : [{}, {}, {}, {}, {}, {}]).map((ad, i) => (
                <span key={ad.src || i}>
                  {ad.src ? <img src={ad.src} alt="" loading="lazy" /> : <small>{["Ad design", "Social post", "Promo", "Story cover", "Brand visual", "Poster"][i]}</small>}
                </span>
              ))}
            </div>
          </div>
          <div className="st-info">
            <span className="st-yr">{num()} · Ads &amp; designs</span>
            <span className="st-orb" aria-hidden="true"></span>
            <div>
              <div className="st-cat">Ads &amp; visuals</div>
              <h3>Visuals that stop the scroll</h3>
              <p>Ad designs, social posts and promo graphics made to bring in real inquiries.</p>
              <Link to="/work#ads" className="st-cardlink">See all designs <Arrow size={12} /></Link>
            </div>
          </div>
        </article>
      )}

      {withVideos && <VideoStage number={num()} />}
    </div>
  );
}

// Big closing call-to-action
export function StudioCta({
  title = "Your project could be",
  gold = "next.",
  text = "Tell us about your business — we'll reply with ideas and a clear quote.",
}) {
  return (
    <section className="st-cta">
      <span className="st-glow" aria-hidden="true"></span>
      <div className="container">
        <h2 className="reveal">
          <Words text={title} gold={gold} />
        </h2>
        <p className="reveal">{text}</p>
        <div className="st-actions reveal">
          <Pill large />
          <Ghost to="/services">Our services</Ghost>
        </div>
      </div>
    </section>
  );
}

// ---------- Statement extras ----------

// Services: the five services drifting in a slow circle, joined by gold lines
export function ServiceConstellation() {
  const [angle, setAngle] = useState(0);
  const [on, setOn] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;
    let raf = 0;
    const start = performance.now();
    const tick = (now) => { setAngle(((now - start) / 60000) * Math.PI * 2); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    const t = setInterval(() => setOn((n) => (n + 1) % services.length), 2200);
    return () => { cancelAnimationFrame(raf); clearInterval(t); };
  }, []);
  const pts = services.map((_, i) => {
    const a = angle + (i / services.length) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + Math.cos(a) * 34, y: 50 + Math.sin(a) * 30 };
  });
  return (
    <div className="st-const" aria-label="Our services">
      <svg className="st-const-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {pts.map((p, i) => {
          const q = pts[(i + 1) % pts.length];
          return <line key={`r${i}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} vectorEffect="non-scaling-stroke" />;
        })}
        {pts.map((p, i) => (
          <line key={`c${i}`} className={i === on ? "is-on" : ""} x1="50" y1="50" x2={p.x} y2={p.y} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <span className="st-const-core" aria-hidden="true"><OrbitDot /></span>
      {services.map((s, i) => (
        <Link key={s.id} to={`/services/${s.id}`} className={`st-const-card ${i === on ? "is-on" : ""}`} style={{ left: `${pts[i].x}%`, top: `${pts[i].y}%` }}>
          <i><Icon name={s.icon} size={14} /></i>
          {s.title}
        </Link>
      ))}
    </div>
  );
}

// Work: real covers and ad designs fanned like cards, shuffling
export function WorkDeck() {
  const pics = [
    ...videos.filter((v) => v.poster).map((v) => ({ src: v.poster, label: v.client || v.title, video: true })),
    ...ads.map((a) => ({ src: a.src, label: a.client || a.title })),
  ].slice(0, 4);
  const items = pics.length >= 3 ? pics : [
    { label: "Websites" }, { label: "Ad designs" }, { label: "Reels" }, { label: "Content" },
  ];
  const [top, setTop] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;
    const t = setInterval(() => setTop((n) => (n + 1) % items.length), 2800);
    return () => clearInterval(t);
  }, [items.length]);
  const n = items.length;
  return (
    <Link to="/work#videos" className="st-deck" aria-label="See our work">
      {items.map((it, i) => {
        const pos = (i - top + n) % n; // 0 = front
        const spread = pos - (n - 1) / 2;
        return (
          <span
            key={it.src || it.label}
            className={`st-deck-card ${pos === 0 ? "is-front" : ""}`}
            style={{
              transform: `translate(-50%, -50%) translateX(${spread * 40}%) rotate(${spread * 7}deg) translateY(${Math.abs(spread) * 6}%) scale(${pos === 0 ? 1.08 : 1 - pos * 0.03})`,
              zIndex: n - pos,
            }}
          >
            {it.src ? <img src={it.src} alt="" loading="lazy" /> : <em>{it.label}</em>}
            {it.video && <b className="st-deck-play"><Icon name="play" size={12} /></b>}
            <small>{it.label}</small>
          </span>
        );
      })}
    </Link>
  );
}

// Contact: friendly reply card with the live time in Manila
export function ReplyCard() {
  const fmt = () => {
    try {
      return new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Manila", hour: "numeric", minute: "2-digit" }).format(new Date());
    } catch (e) {
      return "";
    }
  };
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const t = setInterval(() => setTime(fmt()), 20000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="st-reply">
      <div className="st-reply-top">
        <span className="st-pulse" aria-hidden="true"></span>
        <span>We read every message</span>
      </div>
      <strong>Usually replies within 1 working day</strong>
      {time && <p className="st-reply-time">It's <b>{time}</b> in Manila</p>}
      <div className="st-reply-actions">
        {company.whatsapp && (
          <a className="st-watch" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">
            WhatsApp us <Arrow size={13} />
          </a>
        )}
        <a className="st-reply-mail" href={`mailto:${company.email}`}>Email</a>
      </div>
    </div>
  );
}
