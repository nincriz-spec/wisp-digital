// Wisp Digital: "wow" effects that sit on top of every page
//   - Intro: the fire W on first visit (once per browser session)
//   - Page wipe: a navy panel with a gold edge sweeps between pages
//   - Gold cursor + magnetic buttons (computers only)
//   - Spotlight + 3D tilt on cards, glowing footer wordmark
import { Fragment, useEffect, useRef, useState } from "react";
import { startGoldField } from "../gold-field.js";
import { useLocation, useNavigate } from "react-router-dom";
import { startFire } from "../fire.js";

const MARK = "/brand/wisp-mark-white.png";
const reduced = () => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// ---------- Intro ----------
function Intro() {
  const [stage, setStage] = useState(() => {
    try {
      return sessionStorage.getItem("wisp-intro") ? "done" : "start";
    } catch (e) {
      return "start";
    }
  });
  const backRef = useRef(null);
  const frontRef = useRef(null);

  // Runs once: play the intro, then slide it away
  useEffect(() => {
    if (stage !== "start") return undefined;
    try { sessionStorage.setItem("wisp-intro", "1"); } catch (e) { /* private mode */ }
    document.body.classList.add("wow-lock");
    const stop = backRef.current ? startFire({ back: backRef.current, front: frontRef.current, img: MARK }) : null;
    const t1 = setTimeout(() => setStage("show"), 60);
    const t2 = setTimeout(() => { setStage("out"); document.body.classList.remove("wow-lock"); }, reduced() ? 400 : 2500);
    const t3 = setTimeout(() => { if (stop) stop(); setStage("done"); }, reduced() ? 900 : 3700);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); if (stop) stop(); document.body.classList.remove("wow-lock"); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (stage === "done") return null;
  return (
    <div className={`wow-intro ${stage === "show" || stage === "out" ? "is-show" : ""} ${stage === "out" ? "is-out" : ""}`} aria-hidden="true" style={stage === "out" ? { pointerEvents: "none" } : undefined}>
      <canvas ref={backRef}></canvas>
      <canvas ref={frontRef}></canvas>
      <div className="wow-intro-text">
        <b>Effortlessly <span className="st-gold">elevated.</span></b>
        <small>Wisp Digital</small>
      </div>
      <div className="wow-intro-bar"><i></i></div>
    </div>
  );
}

// ---------- Page wipe ----------
function PageWipe() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [state, setState] = useState("idle"); // idle | in | covered | out
  const pending = useRef(false);
  const first = useRef(true);

  // Catch clicks on links to other pages, cover the screen, then change page
  useEffect(() => {
    if (reduced()) return undefined;
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.hash || url.pathname === window.location.pathname) return; // same page or jump links
      if (url.pathname === "/contact") return; // these links can carry a quote request
      e.preventDefault();
      e.stopPropagation();
      pending.current = true;
      setState("in");
      setTimeout(() => navigate(url.pathname + url.search), 560);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [navigate]);

  // When the page has changed, slide the panel away
  useEffect(() => {
    if (first.current) { first.current = false; return undefined; }
    if (reduced()) return undefined;
    if (!pending.current) setState("covered");
    pending.current = false;
    const t = setTimeout(() => setState("out"), 80);
    const t2 = setTimeout(() => setState("idle"), 760);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, [pathname]);

  return (
    <div className={`wow-wipe is-${state}`} aria-hidden="true">
      <img src={MARK} alt="" />
    </div>
  );
}

// ---------- Cursor, magnetic buttons, spotlight cards, footer glow ----------
const MAGNETIC = ".st-pill, .st-ghost, .st-watch, .st-dots, .chat-button";
const SPOT = ".st-svc-card, .st-card, .st-value, .st-mv-card, .st-panel, .st-wcard";
const TILT = ".st-svc-card, .st-card, .st-value";
const GROW = "a, button, [role='button'], .st-svc-card, .st-card, .st-value";

function Pointer() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [on] = useState(() => finePointer() && !reduced());

  useEffect(() => {
    if (!on) return undefined;
    document.body.classList.add("wow-cursor");
    let mx = -100, my = -100, rx = -100, ry = -100, raf = 0, mag = null, tilt = null;

    const resetMag = () => {
      if (!mag) return;
      const el = mag;
      el.style.transition = "transform .5s cubic-bezier(.2,.7,.2,1)";
      el.style.transform = "";
      setTimeout(() => { el.style.transition = ""; }, 500);
      mag = null;
    };
    const resetTilt = () => {
      if (!tilt) return;
      tilt.style.transform = "";
      tilt = null;
    };

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY;
      if (dotRef.current) dotRef.current.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      const t = e.target;
      if (!t || !t.closest) return;
      if (ringRef.current) ringRef.current.classList.toggle("is-big", !!t.closest(GROW));

      // magnetic buttons
      const m = t.closest(MAGNETIC);
      if (m !== mag) resetMag();
      if (m) {
        mag = m;
        const r = m.getBoundingClientRect();
        m.style.transform = `translate(${(mx - r.left - r.width / 2) * 0.22}px, ${(my - r.top - r.height / 2) * 0.3}px)`;
      }

      // spotlight + tilt
      const s = t.closest(SPOT);
      if (s) {
        const r = s.getBoundingClientRect();
        const px = (mx - r.left) / r.width, py = (my - r.top) / r.height;
        s.style.setProperty("--wx", `${px * 100}%`);
        s.style.setProperty("--wy", `${py * 100}%`);
      }
      const tl = t.closest(TILT);
      if (tl !== tilt) resetTilt();
      if (tl) {
        tilt = tl;
        const r = tl.getBoundingClientRect();
        const px = (mx - r.left) / r.width, py = (my - r.top) / r.height;
        tl.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 9}deg) rotateY(${(px - 0.5) * 11}deg) translateY(-4px)`;
      }

      // footer wordmark glow
      const f = t.closest(".st-foot-word");
      if (f) {
        const r = f.getBoundingClientRect();
        f.style.setProperty("--fx", `${mx - r.left}px`);
        f.style.setProperty("--fy", `${my - r.top}px`);
        f.classList.add("is-lit");
      } else {
        const lit = document.querySelector(".st-foot-word.is-lit");
        if (lit) lit.classList.remove("is-lit");
      }
    };
    const loop = () => {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      if (ringRef.current) ringRef.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    const onLeave = () => { mx = my = -100; resetMag(); resetTilt(); };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
      document.body.classList.remove("wow-cursor");
    };
  }, [on]);

  if (!on) return null;
  return (
    <>
      <div className="wow-ring" ref={ringRef} aria-hidden="true"></div>
      <div className="wow-dot" ref={dotRef} aria-hidden="true"></div>
    </>
  );
}

function GoldField() {
  const ref = useRef(null);
  useEffect(() => startGoldField(ref.current), []);
  return <canvas ref={ref} className="wow-field" aria-hidden="true" />;
}

export default function WowEffects() {
  return (
    <>
      <GoldField />
      <Intro />
      <Pointer />
    </>
  );
}

// ---------- Text effects (used in headings) ----------

// Words rise into place one by one when the heading scrolls into view
export function Words({ text, gold, className = "" }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !window.IntersectionObserver) { setInView(true); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const parts = [
    ...String(text || "").split(/\s+/).filter(Boolean).map((w) => ({ w, g: false })),
    ...String(gold || "").split(/\s+/).filter(Boolean).map((w) => ({ w, g: true })),
  ];
  return (
    <span ref={ref} className={`wow-words ${inView ? "is-in" : ""} ${className}`}>
      {parts.map((p, i) => (
        <Fragment key={i}>
          <span className="wow-w">
            <span className={p.g ? "st-gold" : ""} style={{ transitionDelay: `${i * 0.07}s` }}>{p.w}</span>
          </span>
          {i < parts.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </span>
  );
}

// A sentence whose words light up as you scroll past it. Wrap gold words in *stars*.
export function ScrubText({ text, className = "" }) {
  const ref = useRef(null);
  const [lit, setLit] = useState(0);
  const words = String(text).split(/\s+/).filter(Boolean).map((w) => ({ g: /^\*|\*[.,!?]?$/.test(w) || false, w: w.replace(/\*/g, "") }));
  // mark words between *...* as gold
  let inGold = false;
  String(text).split(/\s+/).filter(Boolean).forEach((w, i) => {
    const starts = w.startsWith("*");
    const ends = /\*[.,!?]?$/.test(w);
    if (starts) inGold = true;
    words[i].g = inGold;
    if (ends) inGold = false;
  });
  useEffect(() => {
    if (reduced()) { setLit(words.length); return undefined; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.35)));
      setLit(Math.round(p * words.length));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, [words.length]);
  return (
    <p ref={ref} className={`wow-scrub ${className}`}>
      {words.map((x, i) => (
        <span key={i} className={`wow-wd ${i < lit ? "is-lit" : ""} ${x.g ? "is-gold" : ""}`}>
          {x.w}{i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
