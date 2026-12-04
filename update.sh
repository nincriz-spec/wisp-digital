#!/usr/bin/env bash
# Wisp Digital — bold navy & gold version (final)
# Usage: bash update.sh   (run from the folder that has package.json)
set -e

if [ ! -f package.json ]; then
  echo "Error: run this from your project folder (the one with package.json)."
  exit 1
fi

mkdir -p src/components src/hooks

echo "Writing index.html"
cat > index.html << 'WISP_EOF'
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Wisp Digital — Websites that impress. Brands that rise.</title>
    <meta
      name="description"
      content="Wisp Digital designs and builds premium websites, ads and marketing for modern businesses."
    />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@400;500;600&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
WISP_EOF

echo "Writing src/main.jsx"
cat > src/main.jsx << 'WISP_EOF'
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
WISP_EOF

echo "Writing src/App.jsx"
cat > src/App.jsx << 'WISP_EOF'
import { useState } from "react";
import useReveal from "./hooks/useReveal.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Process from "./components/Process.jsx";
import Team from "./components/Team.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ChatButton from "./components/ChatButton.jsx";

export default function App() {
  useReveal();
  // Filled in by the "Get a quote" bar in the hero, then used by the contact form
  const [quote, setQuote] = useState(null);

  return (
    <>
      <Header />
      <main>
        <Hero onQuote={setQuote} />
        <Services />
        <Process />
        <Team />
        <Contact quote={quote} />
      </main>
      <Footer />
      <ChatButton />
    </>
  );
}
WISP_EOF

echo "Writing src/data.js"
cat > src/data.js << 'WISP_EOF'
// All the website's text content in one place.
// Edit here to update the site — no need to touch the components.

export const company = {
  name: "Wisp Digital",
  tagline: "Effortlessly elevated.",
  email: "hello@wispdigital.com",
  phone: "[Phone number]",
  // Your WhatsApp number in international format, digits only (e.g. "15551234567").
  // Leave empty and the chat button scrolls to the contact form instead.
  whatsapp: "",
};

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

// Optional: put a photo in /public (e.g. /public/hero.jpg) and set heroImage: "/hero.jpg"
// to show a real photo in the hero instead of the device mockup.
export const heroImage = "";

// Floating quick links on the right of the hero
export const quickLinks = [
  { icon: "website", label: "Website design", href: "#services" },
  { icon: "ads", label: "Ad creatives", href: "#services" },
  { icon: "social", label: "Social media", href: "#services" },
  { icon: "chat", label: "Free consultation", href: "#contact" },
];

// Options for the "Get a quote" bar
export const quoteOptions = {
  projectType: ["New website", "Website redesign", "Online store", "Landing page", "Marketing only"],
  service: ["Website", "Ads & visuals", "Marketing", "Content & vlogs"],
  timeline: ["As soon as possible", "Within 1 month", "1–3 months", "Just exploring"],
};

// Feature strip under the hero
export const features = [
  { icon: "design", title: "Custom design", text: "Made for your brand, not a template" },
  { icon: "mobile", title: "Mobile-first", text: "Looks great on every screen" },
  { icon: "team", title: "One team", text: "Website, ads and content together" },
  { icon: "support", title: "Ongoing care", text: "Updates and support after launch" },
];

export const services = [
  {
    icon: "website",
    title: "Websites",
    text: "Elegant, fast and mobile-ready websites — from landing pages to complete business sites.",
  },
  {
    icon: "ads",
    title: "Ads & Visuals",
    text: "Ad creatives, social graphics and brand visuals that stop the scroll and stay on-brand.",
  },
  {
    icon: "growth",
    title: "Marketing & Sales",
    text: "Campaigns and strategy that turn attention into real clients and steady growth.",
  },
  {
    icon: "video",
    title: "Content & Vlogs",
    text: "Reels, vlogs and social stories that give your brand a voice people remember.",
  },
];

export const steps = [
  { title: "Discover", text: "We learn your goals, your audience and what makes you special." },
  { title: "Design", text: "We shape the look and message, and refine it with you." },
  { title: "Build", text: "We develop your website and create your ads and content." },
  { title: "Launch & Grow", text: "We go live, promote your brand and keep it rising." },
];

// Add a "photo" field later (e.g. photo: "/team/crizel.jpg") to show real photos.
export const team = [
  { name: "Crizel", role: "Founder · Full-Stack Web Developer" },
  { name: "Loraine", role: "Graphic & Visual Designer" },
  { name: "Jayson", role: "Head of Marketing & Sales" },
  { name: "Rex", role: "Social Media Specialist" },
  { name: "Chrysler", role: "Marketing Executive" },
];
WISP_EOF

echo "Writing src/index.css"
cat > src/index.css << 'WISP_EOF'
/* ==========================================================
   Wisp Digital — warm luxury theme (cream, navy & gold)
   Edit brand colors and fonts in :root below.
   ========================================================== */

:root {
  --cream: #F6F1EA;          /* page background */
  --cream-2: #EFE7DC;        /* tinted sections, hero panel */
  --paper: #FBF8F3;          /* cards */
  --white: #FFFFFF;
  --navy: #0E1A2B;           /* primary – buttons, headings */
  --navy-2: #1B2C45;
  --ink: #1C1F26;            /* body text */
  --muted: #6A6560;          /* warm gray text */
  --gold: #B8955A;           /* accent lines and icons */
  --gold-text: #8A6A32;      /* gold readable as text on cream */
  --line: #E4D9CA;           /* warm borders */
  --line-soft: #EDE4D8;
  --sky: #8FB3D9;

  --serif: "Cormorant Garamond", "Crimson Text", Georgia, serif;
  --sans: "Inter", system-ui, -apple-system, sans-serif;

  --container: 1240px;
  --section: clamp(80px, 10vw, 128px);
  --radius: 20px;
  --radius-lg: 32px;
  --shadow: 0 18px 50px rgba(60, 45, 25, 0.10);
  --shadow-sm: 0 6px 20px rgba(60, 45, 25, 0.08);
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}

/* ---------- Base ---------- */
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }

body {
  margin: 0;
  font-family: var(--sans);
  color: var(--ink);
  background: var(--cream);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, p, ul, ol { margin: 0; }
ul, ol { padding: 0; list-style: none; }
a { color: inherit; }
img, svg { display: block; }
::selection { background: var(--navy); color: var(--white); }

.container {
  width: 100%;
  max-width: var(--container);
  margin: 0 auto;
  padding: 0 clamp(20px, 4vw, 40px);
}

/* ---------- Type ---------- */
h1, h2 {
  font-family: var(--serif);
  font-weight: 600;
  color: var(--navy);
  letter-spacing: -0.01em;
  text-wrap: balance;
}
h2 { font-size: clamp(38px, 5vw, 64px); line-height: 1.02; }
h3 { font-size: 19px; font-weight: 600; color: var(--navy); }

.gold { color: var(--gold-text); font-style: italic; }

.eyebrow {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--gold-text);
}

/* ---------- Buttons ---------- */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 56px;
  padding: 0 30px;
  border-radius: 999px;
  border: 1px solid transparent;
  font: inherit;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.3s var(--ease), background-color 0.3s, box-shadow 0.3s, border-color 0.3s;
}
.btn:hover { transform: translateY(-2px); }
.btn:disabled { opacity: 0.6; cursor: wait; transform: none; }

.btn-navy { background: var(--navy); color: var(--white); }
.btn-navy:hover { background: var(--navy-2); box-shadow: 0 12px 26px rgba(14, 26, 43, 0.22); }

.btn-outline { background: transparent; color: var(--navy); border: 1.5px solid var(--navy); }
.btn-outline:hover { background: var(--navy); color: var(--white); }

.btn-block { width: 100%; }

.btn-icon-end { padding-right: 6px; gap: 14px; }
.btn-icon-box {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  background: var(--cream-2);
  color: var(--navy);
  display: flex;
  align-items: center;
  justify-content: center;
}

.text-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  font-size: 14px;
  font-weight: 600;
  color: var(--navy);
  text-decoration: none;
  transition: gap 0.3s var(--ease), color 0.3s;
}
.text-link:hover { gap: 12px; color: var(--gold-text); }

/* ---------- Header ---------- */
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(246, 241, 234, 0.86);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid transparent;
  transition: border-color 0.3s;
}
.site-header.is-scrolled { border-color: var(--line); }

.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  height: 84px;
}

.logo { text-decoration: none; }
.logo-lockup { display: flex; align-items: center; gap: 12px; color: var(--navy); }
.logo-mark svg path { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.logo-mark svg .logo-wisp { stroke: var(--gold); }
.logo-words { display: flex; flex-direction: column; line-height: 1; }
.logo-name { font-family: var(--serif); font-size: 26px; font-weight: 500; letter-spacing: 0.18em; }
.logo-sub { font-size: 10px; font-weight: 600; letter-spacing: 0.42em; color: var(--gold-text); margin-top: 4px; }
.logo-lockup.is-light { color: var(--white); }
.logo-lockup.is-light .logo-sub { color: var(--gold); }

.nav-links { display: flex; align-items: center; gap: 36px; }
.nav-link {
  position: relative;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  color: var(--ink);
  transition: color 0.3s;
}
.nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -6px;
  width: 100%;
  height: 1px;
  background: var(--gold);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.4s var(--ease);
}
.nav-link:hover { color: var(--navy); }
.nav-link:hover::after { transform: scaleX(1); transform-origin: left; }

.nav-right { display: flex; align-items: center; gap: 10px; }
.nav-cta-mobile { display: none; }

.nav-toggle {
  display: none;
  width: 44px;
  height: 44px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--paper);
  cursor: pointer;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
}
.nav-toggle span { display: block; width: 16px; height: 1.5px; background: var(--navy); transition: transform 0.3s var(--ease); }
.nav-toggle[aria-expanded="true"] span:nth-child(1) { transform: translateY(3.25px) rotate(45deg); }
.nav-toggle[aria-expanded="true"] span:nth-child(2) { transform: translateY(-3.25px) rotate(-45deg); }

/* ---------- Hero ---------- */
.hero { padding: clamp(32px, 5vw, 56px) 0 clamp(24px, 4vw, 48px); }

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
  gap: clamp(32px, 4vw, 56px);
  align-items: center;
}

.hero-copy { display: flex; flex-direction: column; gap: 26px; align-items: flex-start; }

.hero-title {
  font-size: clamp(48px, 6vw, 88px);
  line-height: 0.98;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.hero-lead { max-width: 480px; font-size: 18px; line-height: 1.7; color: #4E4943; }

.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 4px; }

.tour-link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  color: var(--navy);
}
.tour-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--navy);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.3s, color 0.3s;
}
.tour-link:hover .tour-icon { background: var(--navy); color: var(--white); }

.team-chip {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 18px 12px 12px;
  border-radius: 18px;
  background: var(--paper);
  border: 1px solid var(--line-soft);
  box-shadow: var(--shadow-sm);
}
.avatar-stack { display: flex; }
.avatar-stack span {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  margin-left: -8px;
  border: 2px solid var(--paper);
  background: var(--navy);
  color: var(--gold);
  font-family: var(--serif);
  font-size: 17px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.avatar-stack span:first-child { margin-left: 0; }
.avatar-stack span:nth-child(2) { background: var(--gold); color: var(--navy); }
.avatar-stack span:nth-child(4) { background: var(--navy-2); }
.team-chip-title { font-size: 14px; font-weight: 600; color: var(--navy); }
.team-chip-sub { font-size: 13px; color: var(--muted); }

/* Hero visual panel */
.hero-visual {
  position: relative;
  min-height: 520px;
  border-radius: var(--radius-lg);
  background:
    radial-gradient(circle at 30% 20%, rgba(143, 179, 217, 0.22), transparent 55%),
    var(--navy);
  border: none;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 40px 0 40px 32px;
}
.hero-visual::before {
  content: "";
  position: absolute;
  right: -80px;
  bottom: -120px;
  width: 380px;
  height: 380px;
  border-radius: 50%;
  border: 1px solid rgba(184, 149, 90, 0.55);
}
.hero-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }

/* Device mockups */
.devices { position: relative; width: 60%; margin-left: 4%; }

.laptop-screen {
  position: relative;
  aspect-ratio: 16 / 10.5;
  background: var(--paper);
  border: 10px solid #24375A;
  border-radius: 16px 16px 4px 4px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  overflow: hidden;
  box-shadow: var(--shadow);
}
.laptop-base {
  height: 12px;
  margin: 0 -7%;
  border-radius: 0 0 14px 14px;
  background: linear-gradient(#3A4D6E, #24375A);
}

.ms-nav { display: flex; align-items: center; justify-content: space-between; }
.ms-logo { width: 46px; height: 8px; border-radius: 4px; background: var(--navy); }
.ms-links { display: flex; gap: 8px; }
.ms-links i { width: 24px; height: 5px; border-radius: 3px; background: var(--line); }
.ms-btn { width: 42px; height: 14px; border-radius: 999px; background: var(--navy); }

.ms-hero { display: grid; grid-template-columns: 1.1fr 1fr; gap: 14px; align-items: center; flex: 1; }
.ms-copy { display: flex; flex-direction: column; gap: 7px; }
.ms-eyebrow { font-size: 7px; letter-spacing: 0.2em; color: var(--gold-text); font-weight: 600; }
.ms-title { font-family: var(--serif); font-size: clamp(16px, 2vw, 26px); line-height: 1; color: var(--navy); }
.ms-title em { color: var(--gold-text); }
.ms-line { height: 5px; width: 90%; border-radius: 3px; background: var(--line); }
.ms-line.short { width: 60%; }
.ms-cta { width: 56px; height: 14px; border-radius: 999px; background: var(--gold); margin-top: 4px; }
.ms-image {
  height: 100%;
  min-height: 90px;
  border-radius: 10px;
  background:
    radial-gradient(circle at 35% 40%, var(--sky) 0 22%, transparent 23%),
    linear-gradient(160deg, #DCE5EE, #C7D5E4);
}
.ms-cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.ms-cards i { height: 32px; border-radius: 6px; background: var(--cream-2); border: 1px solid var(--line-soft); }

.phone {
  position: absolute;
  left: -9%;
  bottom: -16%;
  width: 30%;
  aspect-ratio: 9 / 18.5;
  background: #24375A;
  border-radius: 26px;
  padding: 8px;
  box-shadow: var(--shadow);
}
.phone-notch { position: absolute; top: 12px; left: 50%; transform: translateX(-50%); width: 30%; height: 7px; border-radius: 999px; background: #000; opacity: 0.5; }
.phone-screen {
  height: 100%;
  border-radius: 19px;
  background: var(--paper);
  padding: 26px 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.ph-image { height: 42%; border-radius: 10px; background: linear-gradient(160deg, #E9DCC6, #D9C3A0); }
.ph-title { font-family: var(--serif); font-size: clamp(11px, 1.2vw, 16px); color: var(--navy); line-height: 1.05; }
.ph-title em { color: var(--gold-text); }
.ph-line { height: 4px; width: 90%; border-radius: 2px; background: var(--line); }
.ph-line.short { width: 60%; }
.ph-btn { margin-top: auto; height: 16px; border-radius: 999px; background: var(--navy); }

/* Floating quick links */
.quick-links {
  position: absolute;
  top: 50%;
  right: 18px;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 2;
}
.quick-link {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 174px;
  min-height: 48px;
  padding: 8px 12px 8px 8px;
  border-radius: 16px;
  background: rgba(251, 248, 243, 0.82);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow: var(--shadow-sm);
  font-size: 14px;
  font-weight: 500;
  color: var(--navy);
  text-decoration: none;
  transition: transform 0.3s var(--ease), background-color 0.3s;
}
.quick-link:hover { transform: translateX(-4px); background: var(--white); }
.quick-icon {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--navy);
  color: var(--gold);
  display: flex;
  align-items: center;
  justify-content: center;
}
.quick-chevron { margin-left: auto; color: var(--muted); }

/* Quote bar */
.quote-bar {
  position: relative;
  z-index: 3;
  margin: 40px auto 0;
  max-width: 1080px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr)) auto;
  align-items: center;
  gap: 8px;
  padding: 10px;
  border-radius: 24px;
  background: rgba(251, 248, 243, 0.92);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--white);
  box-shadow: var(--shadow);
}
.quote-field {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 14px;
  border-right: 1px solid var(--line);
  cursor: pointer;
}
.quote-field:nth-child(3) { border-right: none; }
.quote-icon { color: var(--gold-text); display: flex; }
.quote-text { display: flex; flex-direction: column; min-width: 0; flex: 1; }
.quote-label { font-size: 12px; color: var(--muted); }
.quote-field select {
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  border: none;
  background: transparent url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%230E1A2B' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") no-repeat right center;
  padding: 2px 20px 2px 0;
  font: inherit;
  font-size: 15px;
  font-weight: 600;
  color: var(--navy);
  cursor: pointer;
}
.quote-field select:focus { outline: none; }
.quote-field:focus-within { border-radius: 14px; background: var(--white); }
.quote-submit { min-height: 56px; border-radius: 18px; padding: 0 26px; }

/* Feature strip */
.feature-strip {
  margin: 24px auto 0;
  max-width: 1080px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  padding: 14px;
  border-radius: 24px;
  background: var(--paper);
  border: 1px solid var(--line-soft);
}
.feature { display: flex; align-items: center; gap: 12px; padding: 8px 10px; }
.feature-icon {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--navy);
  color: var(--gold);
  display: flex;
  align-items: center;
  justify-content: center;
}
.feature-title { display: block; font-size: 15px; font-weight: 700; color: var(--navy); }
.feature-text { display: block; font-size: 13px; color: var(--muted); line-height: 1.4; }

/* ---------- Sections ---------- */
.section { padding: var(--section) 0; }
.section-cream { background: var(--cream-2); }

.section-head {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 720px;
  margin-bottom: clamp(40px, 6vw, 64px);
}
.section-head-center { margin-left: auto; margin-right: auto; text-align: center; align-items: center; }

/* ---------- Services ---------- */
.service-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; }
.service-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 30px 26px 22px;
  border-radius: var(--radius);
  background: var(--paper);
  border: 1px solid var(--line-soft);
  transition: transform 0.4s var(--ease), box-shadow 0.4s var(--ease), border-color 0.4s;
}
.service-card:hover { transform: translateY(-6px); box-shadow: var(--shadow); border-color: var(--line); }
.service-card h3 { font-family: var(--serif); font-size: 30px; font-weight: 600; line-height: 1.1; }
.service-card p { color: var(--muted); font-size: 15px; flex: 1; }
.service-icon {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: var(--navy);
  color: var(--gold);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
}

/* ---------- Process ---------- */
.steps {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 28px;
}
.steps::before {
  content: "";
  position: absolute;
  top: 32px;
  left: 12%;
  right: 12%;
  height: 1px;
  background: var(--gold);
  opacity: 0.5;
}
.step { position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 12px; }
.step-num {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--paper);
  border: 1px solid var(--gold);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--serif);
  font-size: 26px;
  font-style: italic;
  color: var(--gold-text);
  margin-bottom: 10px;
}
.step h3 { font-family: var(--serif); font-size: 28px; font-weight: 600; }
.step p { color: var(--muted); font-size: 15px; max-width: 240px; }

/* ---------- Team ---------- */
.team { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 20px; }
.member {
  padding: 30px 18px 26px;
  border-radius: var(--radius);
  background: var(--paper);
  border: 1px solid var(--line-soft);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  transition: transform 0.4s var(--ease), box-shadow 0.4s var(--ease);
}
.member:hover { transform: translateY(-6px); box-shadow: var(--shadow); }
.member h3 { font-family: var(--serif); font-size: 26px; font-weight: 600; margin-top: 14px; }
.member p { font-size: 13px; color: var(--muted); }
.member-avatar {
  width: 92px;
  height: 92px;
  border-radius: 50%;
  overflow: hidden;
  background: var(--navy);
  color: var(--gold);
  border: 3px solid var(--paper);
  box-shadow: 0 0 0 1px var(--gold);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--serif);
  font-size: 40px;
  font-style: italic;
}
.member-avatar img { width: 100%; height: 100%; object-fit: cover; }

/* ---------- Contact ---------- */
.contact-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: clamp(36px, 6vw, 80px); align-items: start; }
.contact-copy { display: flex; flex-direction: column; gap: 18px; }
.contact-lead { color: var(--muted); font-size: 17px; max-width: 420px; }
.contact-cards { display: flex; flex-direction: column; gap: 12px; margin-top: 12px; }
.contact-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px 14px 14px;
  border-radius: 18px;
  background: var(--paper);
  border: 1px solid var(--line-soft);
  text-decoration: none;
  max-width: 380px;
}
a.contact-card:hover { border-color: var(--gold); }
.contact-card-label { display: block; font-size: 12px; color: var(--muted); }
.contact-card-value { display: block; font-size: 15px; font-weight: 600; color: var(--navy); }

.contact-form {
  background: var(--paper);
  border-radius: 28px;
  border: 1px solid var(--line-soft);
  box-shadow: var(--shadow);
  padding: clamp(24px, 4vw, 40px);
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.chips { border: none; padding: 0; margin: 0; }
.chips legend { font-size: 14px; font-weight: 600; color: var(--navy); margin-bottom: 10px; }
.chip-row { display: flex; flex-wrap: wrap; gap: 8px; }
.chip {
  min-height: 42px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--cream);
  color: var(--navy);
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.25s;
}
.chip:hover { border-color: var(--navy); }
.chip.is-active { background: var(--navy); border-color: var(--navy); color: var(--white); }

.field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.field { display: flex; flex-direction: column; gap: 8px; }
.field span { font-size: 14px; font-weight: 600; color: var(--navy); }
.field input,
.field textarea {
  font: inherit;
  font-size: 15px;
  color: var(--ink);
  background: var(--cream);
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 13px 16px;
  transition: border-color 0.2s, box-shadow 0.2s, background-color 0.2s;
}
.field input::placeholder, .field textarea::placeholder { color: #8F877D; }
.field textarea { resize: vertical; }
.field input:focus,
.field textarea:focus {
  outline: none;
  background: var(--white);
  border-color: var(--gold);
  box-shadow: 0 0 0 4px rgba(184, 149, 90, 0.18);
}

.form-status { font-size: 14px; min-height: 20px; }
.form-status.success { color: #2E6B4A; }
.form-status.error { color: #A12E22; }

/* ---------- Footer ---------- */
.site-footer { background: var(--navy); color: #B9C0CA; padding: 64px 0 28px; }
.footer-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 32px;
  padding-bottom: 36px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}
.footer-brand { display: flex; flex-direction: column; gap: 14px; }
.footer-tagline { font-family: var(--serif); font-style: italic; font-size: 20px; color: var(--gold); }
.footer-nav { display: flex; flex-wrap: wrap; gap: 28px; font-size: 14px; }
.footer-nav a { text-decoration: none; }
.footer-nav a:hover { color: var(--gold); }
.footer-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; padding-top: 24px; font-size: 13px; }
.footer-bottom a { text-decoration: none; }
.footer-bottom a:hover { color: var(--gold); }

/* ---------- Floating chat button ---------- */
.chat-button {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 60;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 6px 20px 6px 6px;
  border-radius: 999px;
  background: var(--white);
  color: var(--navy);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  box-shadow: var(--shadow);
  border: 1px solid var(--line-soft);
  transition: transform 0.3s var(--ease);
}
.chat-button:hover { transform: translateY(-3px); }
.chat-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--navy);
  color: var(--gold);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ---------- Focus ---------- */
a:focus-visible, button:focus-visible, select:focus-visible {
  outline: 2px solid var(--gold-text);
  outline-offset: 3px;
}

/* ---------- Scroll fade-in ---------- */
.reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.9s var(--ease), transform 0.9s var(--ease); }
.reveal.is-visible { opacity: 1; transform: none; }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .reveal { opacity: 1; transform: none; transition: none; }
  * { transition-duration: 0.01ms !important; }
}

/* ---------- Tablet ---------- */
@media (max-width: 1080px) {
  .hero-grid { grid-template-columns: 1fr; }
  .hero-visual { min-height: 460px; }
  .service-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .team { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .feature-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .contact-grid { grid-template-columns: 1fr; }
}

/* ---------- Mobile ---------- */
@media (max-width: 760px) {
  .nav { height: 72px; }
  .nav-cta { display: none; }
  .nav-toggle { display: flex; }
  .nav-links {
    position: absolute;
    top: 72px;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 8px 20px 20px;
    background: var(--cream);
    border-bottom: 1px solid var(--line);
    opacity: 0;
    visibility: hidden;
    transform: translateY(-8px);
    transition: opacity 0.3s var(--ease), transform 0.3s var(--ease), visibility 0.3s;
  }
  .nav-links.open { opacity: 1; visibility: visible; transform: none; }
  .nav-link { font-family: var(--serif); font-size: 26px; padding: 12px 0; border-bottom: 1px solid var(--line-soft); }
  .nav-link::after { display: none; }
  .nav-cta-mobile { display: inline-flex; margin-top: 16px; }

  .hero-visual { min-height: 0; padding: 28px 20px 64px; flex-direction: column; gap: 56px; }
  .devices { width: 86%; }
  .quick-links { position: static; transform: none; width: 100%; display: grid; grid-template-columns: 1fr 1fr; }
  .quick-link { min-width: 0; font-size: 13px; }
  .quick-chevron { display: none; }

  .quote-bar { grid-template-columns: 1fr; padding: 12px; }
  .quote-field { border-right: none; border-bottom: 1px solid var(--line); padding: 10px 8px; }
  .quote-field:nth-child(3) { border-bottom: none; }

  .feature-strip { grid-template-columns: 1fr; }
  .service-grid { grid-template-columns: 1fr; }
  .steps { grid-template-columns: 1fr; gap: 36px; }
  .steps::before { display: none; }
  .team { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .field-row { grid-template-columns: 1fr; }
  .chat-button { padding-right: 6px; }
  .chat-button { font-size: 0; gap: 0; }
}
WISP_EOF

echo "Writing src/hooks/useReveal.js"
cat > src/hooks/useReveal.js << 'WISP_EOF'
import { useEffect } from "react";

// Fades elements with the class "reveal" into view as you scroll.
export default function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
WISP_EOF

echo "Writing src/components/ChatButton.jsx"
cat > src/components/ChatButton.jsx << 'WISP_EOF'
import { company } from "../data.js";
import Icon from "./Icon.jsx";

// Floating "Chat with us" button (bottom-right).
// Opens WhatsApp if a number is set in data.js, otherwise scrolls to the contact form.
export default function ChatButton() {
  const href = company.whatsapp ? `https://wa.me/${company.whatsapp}` : "#contact";

  return (
    <a
      href={href}
      className="chat-button"
      target={company.whatsapp ? "_blank" : undefined}
      rel={company.whatsapp ? "noopener noreferrer" : undefined}
    >
      <span className="chat-icon"><Icon name="chat" size={18} /></span>
      Chat with us
    </a>
  );
}
WISP_EOF

echo "Writing src/components/Contact.jsx"
cat > src/components/Contact.jsx << 'WISP_EOF'
import { useEffect, useState } from "react";
import { company, quoteOptions } from "../data.js";
import Icon from "./Icon.jsx";

// Paste your Formspree endpoint here to receive messages by email,
// e.g. "https://formspree.io/f/abcdwxyz". Leave empty for demo mode.
const FORM_ENDPOINT = "";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SERVICES = quoteOptions.service;

export default function Contact({ quote }) {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [picked, setPicked] = useState([]);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  // When someone uses the "Get a quote" bar, pre-fill the form
  useEffect(() => {
    if (!quote) return;
    setPicked([quote.service]);
    setValues((prev) => ({
      ...prev,
      message: `Project type: ${quote.projectType}\nTimeline: ${quote.timeline}\n\n${prev.message}`.trim() + "\n",
    }));
    setStatus({ type: "", text: "" });
  }, [quote]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const toggleService = (service) => {
    setPicked((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();

    if (!name || !email || !message) {
      setStatus({ type: "error", text: "Please fill in all fields." });
      return;
    }
    if (!EMAIL_PATTERN.test(email)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    const success = () => {
      setStatus({ type: "success", text: `Thank you, ${name}. We'll be in touch soon.` });
      setValues({ name: "", email: "", message: "" });
      setPicked([]);
    };

    if (!FORM_ENDPOINT) {
      success();
      return;
    }

    try {
      setSending(true);
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message, services: picked.join(", ") }),
      });
      if (!response.ok) throw new Error("Request failed");
      success();
    } catch {
      setStatus({ type: "error", text: `Something went wrong. Please email us at ${company.email}.` });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section section-cream">
      <div className="container contact-grid">
        <div className="contact-copy reveal">
          <p className="eyebrow">Let's work together</p>
          <h2>
            Ready to <span className="gold">rise?</span>
          </h2>
          <p className="contact-lead">
            Tell us about your business and what you need. We'll get back to you with ideas
            and a clear quote.
          </p>

          <div className="contact-cards">
            <a href={`mailto:${company.email}`} className="contact-card">
              <span className="quick-icon"><Icon name="chat" size={16} /></span>
              <span>
                <span className="contact-card-label">Email</span>
                <span className="contact-card-value">{company.email}</span>
              </span>
            </a>
            <div className="contact-card">
              <span className="quick-icon"><Icon name="support" size={16} /></span>
              <span>
                <span className="contact-card-label">Phone</span>
                <span className="contact-card-value">{company.phone}</span>
              </span>
            </div>
          </div>
        </div>

        <form className="contact-form reveal" onSubmit={handleSubmit} noValidate>
          <fieldset className="chips">
            <legend>I'm interested in</legend>
            <div className="chip-row">
              {SERVICES.map((service) => (
                <button
                  type="button"
                  key={service}
                  className={`chip ${picked.includes(service) ? "is-active" : ""}`}
                  aria-pressed={picked.includes(service)}
                  onClick={() => toggleService(service)}
                >
                  {service}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="field-row">
            <label className="field">
              <span>Name</span>
              <input type="text" name="name" autoComplete="name" placeholder="Your full name" value={values.name} onChange={handleChange} required />
            </label>
            <label className="field">
              <span>Email</span>
              <input type="email" name="email" autoComplete="email" placeholder="you@company.com" value={values.email} onChange={handleChange} required />
            </label>
          </div>

          <label className="field">
            <span>Project details</span>
            <textarea name="message" rows={5} placeholder="Tell us about your business and goals" value={values.message} onChange={handleChange} required />
          </label>

          <button type="submit" className="btn btn-navy btn-block" disabled={sending}>
            {sending ? "Sending…" : "Send message"} <Icon name="arrow" size={16} />
          </button>
          <p className={`form-status ${status.type}`} role="status" aria-live="polite">
            {status.text}
          </p>
        </form>
      </div>
    </section>
  );
}
WISP_EOF

echo "Writing src/components/Footer.jsx"
cat > src/components/Footer.jsx << 'WISP_EOF'
import { company, navLinks } from "../data.js";
import { Logo } from "./Header.jsx";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo light />
            <p className="footer-tagline">{company.tagline}</p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <p>© {year} {company.name}. All rights reserved.</p>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </div>
      </div>
    </footer>
  );
}
WISP_EOF

echo "Writing src/components/Header.jsx"
cat > src/components/Header.jsx << 'WISP_EOF'
import { useEffect, useState } from "react";
import { company, navLinks } from "../data.js";
import Icon from "./Icon.jsx";

export function Logo({ light = false }) {
  return (
    <span className={`logo-lockup ${light ? "is-light" : ""}`}>
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 40 40" width="40" height="40">
          <path d="M6 12 L13 29 L20 15 L27 29 L34 12" />
          <path d="M9 34 C 15 30, 23 30, 31 34" className="logo-wisp" />
        </svg>
      </span>
      <span className="logo-words">
        <span className="logo-name">WISP</span>
        <span className="logo-sub">DIGITAL</span>
      </span>
    </span>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="container nav">
        <a href="#top" className="logo" aria-label={`${company.name} home`} onClick={closeMenu}>
          <Logo />
        </a>

        <div className={`nav-links ${menuOpen ? "open" : ""}`} id="nav-links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link" onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-navy nav-cta-mobile" onClick={closeMenu}>
            Book a call
          </a>
        </div>

        <div className="nav-right">
          <a href="#contact" className="btn btn-navy btn-icon-end nav-cta">
            Book a call
            <span className="btn-icon-box"><Icon name="calendar" size={16} /></span>
          </a>
          <button
            className="nav-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </header>
  );
}
WISP_EOF

echo "Writing src/components/Hero.jsx"
cat > src/components/Hero.jsx << 'WISP_EOF'
import { useState } from "react";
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

function QuoteBar({ onQuote }) {
  const [form, setForm] = useState({
    projectType: quoteOptions.projectType[0],
    service: quoteOptions.service[0],
    timeline: quoteOptions.timeline[0],
  });

  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    onQuote({ ...form });
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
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

export default function Hero({ onQuote }) {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow reveal">Premium websites. Modern marketing.</p>

          <h1 className="hero-title reveal">
            Websites That <span className="gold">Impress.</span>
            <br />
            Brands That <span className="gold">Rise.</span>
          </h1>

          <p className="hero-lead reveal">
            Web design, development, ads and social media — crafted by one creative tech
            team for businesses that want to stand out.
          </p>

          <div className="hero-actions reveal">
            <a href="#contact" className="btn btn-navy">
              Start a project <Icon name="chevron" size={16} />
            </a>
            <a href="#services" className="btn btn-outline">
              Explore services <Icon name="chevron" size={16} />
            </a>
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
              <a key={link.label} href={link.href} className="quick-link">
                <span className="quick-icon"><Icon name={link.icon} size={16} /></span>
                <span>{link.label}</span>
                <Icon name="chevron" size={14} className="quick-chevron" />
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="container">
        <QuoteBar onQuote={onQuote} />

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
WISP_EOF

echo "Writing src/components/Icon.jsx"
cat > src/components/Icon.jsx << 'WISP_EOF'
// Simple line icons used across the site.
const paths = {
  website: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
    </>
  ),
  ads: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <circle cx="9" cy="9" r="2" />
      <path d="M21 15l-5-5L5 21" />
    </>
  ),
  social: (
    <>
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6" />
    </>
  ),
  chat: (
    <>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z" />
      <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
    </>
  ),
  growth: (
    <>
      <path d="M4 18l6-6 4 4 6-8" />
      <path d="M15 8h5v5" />
    </>
  ),
  video: (
    <>
      <rect x="3" y="6" width="13" height="12" rx="2.5" />
      <path d="M16 10l5-3v10l-5-3" />
    </>
  ),
  design: (
    <>
      <path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />
    </>
  ),
  mobile: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </>
  ),
  team: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <circle cx="17" cy="9" r="2.3" />
      <path d="M16 13.6a4.5 4.5 0 0 1 4.5 4.4" />
    </>
  ),
  support: (
    <>
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <rect x="3" y="13" width="4" height="6" rx="1.5" />
      <rect x="17" y="13" width="4" height="6" rx="1.5" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3l9 5-9 5-9-5z" />
      <path d="M3 13l9 5 9-5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  chevron: <path d="M9 6l6 6-6 6" />,
  play: <path d="M9 7l8 5-8 5z" />,
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
};

export default function Icon({ name, size = 20, className = "" }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
WISP_EOF

echo "Writing src/components/Process.jsx"
cat > src/components/Process.jsx << 'WISP_EOF'
import { steps } from "../data.js";

export default function Process() {
  return (
    <section id="process" className="section section-cream">
      <div className="container">
        <div className="section-head section-head-center reveal">
          <p className="eyebrow">How we work</p>
          <h2>
            Simple, clear and <span className="gold">done with care.</span>
          </h2>
        </div>

        <ol className="steps">
          {steps.map((step, index) => (
            <li className="step reveal" key={step.title}>
              <span className="step-num">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
WISP_EOF

echo "Writing src/components/Services.jsx"
cat > src/components/Services.jsx << 'WISP_EOF'
import { services } from "../data.js";
import Icon from "./Icon.jsx";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">What we do</p>
          <h2>
            Everything your brand needs, <span className="gold">in one team.</span>
          </h2>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card reveal" key={service.title}>
              <span className="service-icon"><Icon name={service.icon} size={22} /></span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href="#contact" className="text-link">
                Get started <Icon name="arrow" size={14} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
WISP_EOF

echo "Writing src/components/Team.jsx"
cat > src/components/Team.jsx << 'WISP_EOF'
import { team } from "../data.js";

export default function Team() {
  return (
    <section id="team" className="section">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Our team</p>
          <h2>
            A small team with a <span className="gold">big passion.</span>
          </h2>
        </div>

        <div className="team">
          {team.map((member) => (
            <article className="member reveal" key={member.name}>
              <div className="member-avatar">
                {member.photo ? (
                  <img src={member.photo} alt={member.name} />
                ) : (
                  <span aria-hidden="true">{member.name.charAt(0)}</span>
                )}
              </div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
WISP_EOF

rm -f src/App.css data.js src/components/About.jsx

echo ""
echo "Done! Wisp Digital has been updated."
echo "Run: npm run dev   (or just refresh the browser if it is already running)"