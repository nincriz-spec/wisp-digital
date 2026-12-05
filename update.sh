#!/usr/bin/env bash
# Wisp Digital — ALL latest website changes: every service now has its own packages page
# Usage: bash update.sh   (run from the folder that has package.json)
set -e

if [ ! -f package.json ]; then
  echo "Error: run this from your project folder (the one with package.json)."
  exit 1
fi

mkdir -p src/components src/hooks src/pages public/work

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
      content="Wisp Digital designs and builds premium websites, custom software systems, ads and marketing for modern businesses."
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

echo "Writing public/_redirects"
cat > public/_redirects << 'WISP_EOF'
/*    /index.html   200
WISP_EOF

echo "Writing src/main.jsx"
cat > src/main.jsx << 'WISP_EOF'
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
WISP_EOF

echo "Writing src/App.jsx"
cat > src/App.jsx << 'WISP_EOF'
import { Route, Routes } from "react-router-dom";
import useReveal from "./hooks/useReveal.js";
import ScrollManager from "./components/ScrollManager.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ChatButton from "./components/ChatButton.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import ServicePackages from "./pages/ServicePackages.jsx";
import About from "./pages/About.jsx";
import Work from "./pages/Work.jsx";
import Contact from "./pages/Contact.jsx";
import Privacy from "./pages/Privacy.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  useReveal();

  return (
    <>
      <ScrollManager />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:serviceId" element={<ServicePackages />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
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
  email: "admin@wispdigital.com",
  phone: "+63 966 549 4202",
  // Your WhatsApp number in international format, digits only (e.g. "15551234567").
  // Leave empty and the chat button opens the Contact page instead.
  whatsapp: "639665494202",
};

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Work", to: "/work" },
  { label: "Contact", to: "/contact" },
];

// Browser tab titles for each page
export const pageTitles = {
  "/services": "Services",
  "/about": "About",
  "/work": "Work",
  "/contact": "Contact",
  "/privacy": "Privacy Policy",
};

// Optional: put a photo in /public (e.g. /public/hero.jpg) and set heroImage: "/hero.jpg"
// to show a real photo in the home hero instead of the device mockup.
export const heroImage = "";

// Floating quick links on the right of the home hero
export const quickLinks = [
  { icon: "website", label: "Website design", to: "/services#websites" },
  { icon: "ads", label: "Ad creatives", to: "/services#ads" },
  { icon: "code", label: "Software systems", to: "/services#software" },
  { icon: "chat", label: "Free consultation", to: "/contact" },
];

// Options for the "Get a quote" bar
export const quoteOptions = {
  projectType: ["New website", "Software system", "Website redesign", "Online store", "Landing page", "Marketing only"],
  service: ["Website", "Software system", "Ads & visuals", "Marketing", "Content & vlogs"],
  timeline: ["As soon as possible", "Within 1 month", "1–3 months", "Just exploring"],
};

// Feature strip under the home hero
export const features = [
  { icon: "design", title: "Custom design", text: "Made for your brand, not a template" },
  { icon: "mobile", title: "Mobile-first", text: "Looks great on every screen" },
  { icon: "team", title: "One team", text: "Tech, design and marketing together" },
  { icon: "support", title: "Ongoing care", text: "Monthly maintenance plans" },
];

// Services: short text for cards, details for the Services page, and each service's
// own packages (shown on /services/<id>, e.g. /services/websites). No prices are shown.
// - scope: what the package covers (pages, designs, platforms…)
// - extras: ongoing costs shown on every package of that service
export const services = [
  {
    id: "websites",
    packageTitle: "Website",
    icon: "website",
    title: "Websites",
    text: "Elegant, fast and mobile-ready websites — from landing pages to complete business sites.",
    intro:
      "Your website is often the first impression people have of your business. We design and build sites that look premium, load fast and turn visitors into clients.",
    includes: [
      "Custom website design",
      "Mobile-friendly, responsive layout",
      "Development and launch",
      "Contact forms and WhatsApp buttons",
      "Basic SEO setup so Google can find you",
      "Optional monthly maintenance",
    ],
    quoteName: "Website",
    extras: [
      { label: "Domain name", period: "per year" },
      { label: "Maintenance", period: "per month" },
    ],
    packages: [
      {
        id: "basic",
        name: "Basic",
        tagline: "Get your business online",
        bestFor: "A clean, professional website — just like this Wisp Digital site you're on now.",
        scope: "Up to 5 pages",
        includes: [
          "Mobile-friendly, responsive design",
          "Contact form and WhatsApp button",
          "Basic SEO setup",
          "Launch and setup",
        ],
      },
      {
        id: "business",
        name: "Business",
        tagline: "Grow with a complete brand presence",
        bestFor: "Growing businesses, clinics and established companies.",
        featured: true,
        scope: "6–10 pages",
        includes: [
          "Everything in Basic",
          "Custom branding",
          "Content management system (edit your own content)",
          "Appointment booking or inquiry system",
          "Customer login and sign-up",
        ],
      },
      {
        id: "premium",
        name: "Premium",
        tagline: "Fully customized for your business",
        bestFor: "Businesses that need a website built entirely around how they work.",
        scope: "Fully customized",
        includes: [
          "Everything in Business",
          "Pages and features planned together with you",
          "Fully custom design",
          "Custom features built around your workflow",
        ],
      },
    ],
  },
  {
    id: "software",
    packageTitle: "Software System",
    icon: "code",
    title: "Software Systems",
    text: "Custom web apps and business systems — booking, inventory, dashboards and more, built around how you work.",
    intro:
      "Every business works differently. We build custom software that fits the way you work — from simple internal tools to complete business systems your team uses every day.",
    includes: [
      "Custom web applications",
      "Business systems like booking, inventory or POS",
      "Admin dashboards and reports",
      "User accounts and secure logins",
      "Connections to tools you already use",
      "Optional monthly maintenance",
    ],
    quoteName: "Software system",
    extras: [
      { label: "Domain name", period: "per year" },
      { label: "Maintenance", period: "per month" },
    ],
    packages: [
      {
        id: "basic",
        name: "Basic",
        tagline: "A simple tool for your business",
        bestFor: "Small businesses replacing paper records or spreadsheets.",
        scope: "1 core feature",
        includes: [
          "One system, such as booking, inventory or records",
          "Simple admin dashboard",
          "Secure login for your team",
          "Works on computers and phones",
          "Setup and launch",
        ],
      },
      {
        id: "business",
        name: "Business",
        tagline: "A complete business system",
        bestFor: "Growing businesses that need several tools working together.",
        featured: true,
        scope: "Multiple connected features",
        includes: [
          "Everything in Basic",
          "Accounts for staff and customers",
          "Different access levels for each role",
          "Reports and data exports",
          "Regular data backups",
        ],
      },
      {
        id: "premium",
        name: "Premium",
        tagline: "Fully customized platform",
        bestFor: "Businesses that need software built entirely around how they work.",
        scope: "Fully customized",
        includes: [
          "Everything in Business",
          "Features planned together with you",
          "Built around your exact workflow",
          "Connections to other apps you use",
          "Ready to grow with your business",
        ],
      },
    ],
  },
  {
    id: "ads",
    packageTitle: "Ads & Visuals",
    icon: "ads",
    title: "Ads & Visuals",
    text: "Ad creatives, social graphics and brand visuals that stop the scroll and stay on-brand.",
    intro:
      "Great visuals make people stop scrolling. Our designer creates ads and graphics that look professional and match your brand everywhere they appear.",
    includes: [
      "Social media ad creatives",
      "Post and story graphics",
      "Banners and promotional materials",
      "Brand visuals and templates",
      "Designs sized for every platform",
    ],
    quoteName: "Ads & visuals",
    extras: [],
    packages: [
      {
        id: "basic",
        name: "Basic",
        tagline: "Starter visuals",
        bestFor: "Businesses that need a few great designs for social media or ads.",
        scope: "Up to 5 designs",
        includes: [
          "Social media posts or ad creatives",
          "Sized for Facebook, Instagram and TikTok",
          "Designs that match your brand",
        ],
      },
      {
        id: "business",
        name: "Business",
        tagline: "A full set for your campaigns",
        bestFor: "Businesses running regular promotions and ads.",
        featured: true,
        scope: "Up to 15 designs",
        includes: [
          "Everything in Basic",
          "Posts, stories and ad creatives",
          "Banners and promotional materials",
          "Reusable brand templates",
        ],
      },
      {
        id: "premium",
        name: "Premium",
        tagline: "Your complete brand visuals",
        bestFor: "Brands that want a consistent look everywhere they appear.",
        scope: "Fully customized",
        includes: [
          "Everything in Business",
          "Complete brand visual kit",
          "Brand style guide",
          "Campaign visuals for every platform",
        ],
      },
    ],
  },
  {
    id: "marketing",
    packageTitle: "Marketing & Sales",
    icon: "growth",
    title: "Marketing & Sales",
    text: "Campaigns and strategy that turn attention into real clients and steady growth.",
    intro:
      "Attention only matters if it brings results. We plan and run campaigns that help the right people find you, trust you and get in touch.",
    includes: [
      "Marketing strategy and planning",
      "Social media campaigns",
      "Paid ads management",
      "Promotions and launch campaigns",
      "Simple reports on what's working",
    ],
    quoteName: "Marketing",
    extras: [
      { label: "Billing", period: "per month" },
      { label: "Ad budget", period: "paid to the platforms" },
    ],
    packages: [
      {
        id: "basic",
        name: "Basic",
        tagline: "Get noticed",
        bestFor: "Businesses starting to market themselves online.",
        scope: "1 platform",
        includes: [
          "Simple marketing plan",
          "Social media page setup and optimization",
          "1 promotional campaign per month",
          "Simple monthly report",
        ],
      },
      {
        id: "business",
        name: "Business",
        tagline: "Grow steadily",
        bestFor: "Businesses ready to turn attention into regular clients.",
        featured: true,
        scope: "Up to 3 platforms",
        includes: [
          "Everything in Basic",
          "Paid ads management",
          "Audience targeting",
          "Monthly campaigns and promotions",
          "Detailed monthly report",
        ],
      },
      {
        id: "premium",
        name: "Premium",
        tagline: "Full-scale growth",
        bestFor: "Businesses that want their marketing fully handled.",
        scope: "Fully customized",
        includes: [
          "Everything in Business",
          "Strategy planned together with you",
          "Launch campaigns and promotions",
          "Lead generation and sales support",
          "Regular strategy meetings",
        ],
      },
    ],
  },
  {
    id: "content",
    packageTitle: "Content & Vlogs",
    icon: "video",
    title: "Content & Vlogs",
    text: "Reels, vlogs and social stories that give your brand a voice people remember.",
    intro:
      "People connect with people. Our content team creates reels, vlogs and posts that show the real story behind your brand.",
    includes: [
      "Short-form reels and TikToks",
      "Brand vlogs and behind-the-scenes videos",
      "Social media posting and scheduling",
      "Captions and content calendars",
    ],
    quoteName: "Content & vlogs",
    extras: [{ label: "Billing", period: "per month" }],
    packages: [
      {
        id: "basic",
        name: "Basic",
        tagline: "Start showing up",
        bestFor: "Businesses that want a steady presence on social media.",
        scope: "Up to 4 reels per month",
        includes: [
          "Short reels or TikToks",
          "Captions and hashtags",
          "Posting on 1 platform",
        ],
      },
      {
        id: "business",
        name: "Business",
        tagline: "Tell your brand story",
        bestFor: "Brands ready to grow an audience with regular content.",
        featured: true,
        scope: "Up to 8 reels + 1 vlog per month",
        includes: [
          "Everything in Basic",
          "Brand vlog or behind-the-scenes video",
          "Monthly content calendar",
          "Posting and scheduling on up to 3 platforms",
        ],
      },
      {
        id: "premium",
        name: "Premium",
        tagline: "Your full content team",
        bestFor: "Brands that want content to be a big part of their marketing.",
        scope: "Fully customized",
        includes: [
          "Everything in Business",
          "Content plan made together with you",
          "Regular vlogs and on-location shoots",
          "Posting on all your platforms",
        ],
      },
    ],
  },
];

export const steps = [
  { title: "Discover", text: "We learn your goals, your audience and what makes you special." },
  { title: "Design", text: "We shape the look and message, and refine it with you." },
  { title: "Build", text: "We develop your website and create your ads and content." },
  { title: "Launch & Grow", text: "We go live, promote your brand and keep it rising." },
];

export const about = {
  story: [
    "Wisp Digital started with a simple idea: technology is our passion, and we wanted to build a company around the work we love.",
    "The name comes from the wisp — the thin, high cloud that drifts above everything else. Our work should feel the same: light, refined, and always a level higher.",
    "Today we're a small team of a developer, a designer and marketers who work together on every project — from websites and custom software to ads and content — so everything feels like one brand.",
  ],
  mission:
    "To lift brands higher through elegant websites, refined design, and story-driven marketing — crafted with care by a close-knit team that treats every client's vision as its own.",
  vision:
    "To grow a thriving tech company built on our passion for creating — doing the work we love, delivering real results for every client, and building a business that rewards the team behind it.",
};

export const values = [
  { title: "Craft", text: "Every pixel, line of code and caption is made with intention." },
  { title: "Clarity", text: "Clean design, honest communication and a simple process." },
  { title: "Lift", text: "We measure success by how far our clients rise." },
  { title: "Trust", text: "We keep our word, protect your brand and deliver what we promise." },
  { title: "Together", text: "Development, design and marketing work as one team." },
];

// Add a "photo" field later (e.g. photo: "/team/crizel.jpg") to show real photos.
export const team = [
  { name: "Crizel", role: "Founder · Full-Stack Web Developer" },
  { name: "Loraine", role: "Graphic & Visual Designer" },
  { name: "Rex", role: "Social Media Specialist" },
  { name: "Genievive", role: "Marketing Executive" },
];

// Your finished projects. They appear on the Home page ("Recent work") and the Work page.
// The first project is shown as the big featured card.
// - image: optional screenshot in /public/work (e.g. "/work/itravel.jpg"). Without one,
//   a styled browser preview is shown using "color" and "headline".
// - logo: optional logo image in /public/work (e.g. "/work/itravel-logo.png"), shown on the
//   Home page logo row. Without one, the project name is shown as a wordmark in "color".
// - link: the live website (opens in a new tab)
export const projects = [
  {
    title: "iTravel",
    category: "Website",
    text: "A travel website where visitors can search for places to stay, flights and tours — and keep all their trip plans in one place.",
    highlights: ["Lodging and flight search", "Activities and tours", "Trip planning in one place"],
    link: "https://itravelmemoirs.com",
    linkLabel: "itravelmemoirs.com",
    image: "",
    logo: "/work/itravel-logo.png",
    color: "#24453D",
    headline: "Travel. Discover. Begin again.",
  },
];

export const faqs = [
  {
    q: "How long does a website take?",
    a: "It depends on the size of the project. A simple landing page is quicker than a full business website. We'll give you a clear timeline with your quote.",
  },
  {
    q: "Can you build a custom system for my business?",
    a: "Yes. Tell us how your business works and what slows you down — for example bookings, inventory or reports — and we'll suggest a system that fits.",
  },
  {
    q: "Can you help with my existing website?",
    a: "Yes. We can redesign it, improve it, or add new pages and features.",
  },
  {
    q: "Do you only build websites?",
    a: "No. We also build custom software systems, create ads and visuals, run marketing campaigns, and produce content like reels and vlogs — all from one team.",
  },
  {
    q: "What happens after my website launches?",
    a: "We can keep it running smoothly with a monthly maintenance plan that covers updates, fixes and small changes. Your domain name is renewed yearly.",
  },
  {
    q: "How do we get started?",
    a: "Send us a message through the contact form or the chat button. We'll reply, ask a few questions about your business, and then send ideas and a quote.",
  },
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
.nav-link:hover::after,
.nav-link.is-active::after { transform: scaleX(1); transform-origin: left; }
.nav-link.is-active { color: var(--navy); }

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
.service-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 20px; }
.service-grid .service-card { grid-column: span 2; }
.service-grid .service-card:nth-child(-n + 2) { grid-column: span 3; }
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
.team { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; }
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
.site-footer { background: var(--navy); color: #B9C0CA; padding: 72px 0 28px; font-size: 14px; }
.footer-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 48px;
  padding-bottom: 44px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}
.footer-brand { display: flex; flex-direction: column; gap: 14px; max-width: 320px; }
.footer-tagline { font-family: var(--serif); font-style: italic; font-size: 22px; color: var(--gold); }
.footer-about { line-height: 1.6; }
.footer-cols { display: flex; flex-wrap: wrap; gap: 56px; }
.footer-col { display: flex; flex-direction: column; gap: 10px; }
.footer-heading { color: var(--white); font-weight: 600; margin-bottom: 4px; }
.footer-col a { text-decoration: none; }
.footer-col a:hover { color: var(--gold); }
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


/* ==========================================================
   Inner pages
   ========================================================== */
.section-tight { padding-top: clamp(48px, 6vw, 72px); }
.gold-light { color: var(--gold); font-style: italic; }

/* Page hero */
.page-hero {
  padding: clamp(56px, 8vw, 104px) 0 clamp(40px, 5vw, 64px);
  border-bottom: 1px solid var(--line-soft);
  background:
    radial-gradient(circle at 85% 0%, rgba(184, 149, 90, 0.14), transparent 45%),
    var(--cream);
}
.page-hero-inner { display: flex; flex-direction: column; gap: 20px; }
.page-hero-inner > * { max-width: 900px; }
.page-title { font-size: clamp(44px, 6vw, 84px); line-height: 1; font-weight: 600; letter-spacing: -0.02em; }
.page-lead { max-width: 560px; font-size: 18px; line-height: 1.7; color: #4E4943; }

/* Buttons for dark backgrounds */
.btn-gold { background: var(--gold); color: var(--navy); }
.btn-gold:hover { background: #CBA86C; }
.btn-ghost-light { color: var(--white); border: 1.5px solid rgba(255, 255, 255, 0.4); }
.btn-ghost-light:hover { border-color: var(--white); background: rgba(255, 255, 255, 0.06); }

/* CTA band */
.cta-band {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  padding: clamp(36px, 5vw, 64px);
  border-radius: var(--radius-lg);
  background:
    radial-gradient(circle at 90% 10%, rgba(184, 149, 90, 0.22), transparent 45%),
    var(--navy);
  color: #C9D0DA;
}
.cta-band h2 { color: var(--white); margin-bottom: 10px; }
.cta-band p { max-width: 460px; font-size: 17px; }
.cta-actions { display: flex; flex-wrap: wrap; gap: 12px; }

/* Home intro */
.intro-split { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 6vw, 80px); align-items: start; }
.intro-split h2 { margin-top: 16px; }
.intro-copy { display: flex; flex-direction: column; gap: 16px; font-size: 17px; color: #4E4943; }

/* Services page */
.service-tabs { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 40px; }
.service-tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--paper);
  color: var(--navy);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: border-color 0.3s, background-color 0.3s, color 0.3s;
}
.service-tab:hover { background: var(--navy); border-color: var(--navy); color: var(--white); }

.service-details { display: flex; flex-direction: column; gap: clamp(56px, 8vw, 96px); }
.service-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(32px, 6vw, 80px);
  align-items: center;
  scroll-margin-top: 110px;
}
.service-detail.is-reversed .service-detail-copy { order: 2; }
.service-detail-copy { display: flex; flex-direction: column; align-items: flex-start; gap: 18px; }
.service-number { font-family: var(--serif); font-style: italic; font-size: 28px; color: var(--gold-text); }
.service-intro { font-size: 17px; line-height: 1.7; color: #4E4943; max-width: 480px; }
.service-detail-card {
  padding: clamp(28px, 4vw, 44px);
  border-radius: var(--radius-lg);
  background: var(--paper);
  border: 1px solid var(--line-soft);
  box-shadow: var(--shadow-sm);
}
.service-icon-lg { width: 64px; height: 64px; }
.includes-title { font-size: 13px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold-text); margin: 18px 0 14px; }
.includes { display: flex; flex-direction: column; gap: 12px; }
.includes li { display: flex; align-items: center; gap: 12px; font-size: 16px; color: var(--ink); }
.check {
  width: 26px;
  height: 26px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--cream-2);
  color: var(--gold-text);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* About page */
.story { display: grid; grid-template-columns: minmax(160px, 1fr) 3fr; gap: 48px; }
.story-text { display: flex; flex-direction: column; gap: 20px; }
.story-text p { font-family: var(--serif); font-size: clamp(22px, 2.4vw, 30px); line-height: 1.4; color: var(--navy); }

.mv-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.mv-card {
  padding: clamp(32px, 4vw, 48px);
  border-radius: var(--radius-lg);
  background: var(--paper);
  border: 1px solid var(--line-soft);
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.mv-card-dark { background: var(--navy); border-color: var(--navy); }
.mv-card-dark .eyebrow { color: var(--gold); }
.mv-text { font-family: var(--serif); font-size: clamp(22px, 2.2vw, 28px); line-height: 1.4; color: var(--navy); }
.mv-card-dark .mv-text { color: var(--white); }

.values-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px; }
.value-card {
  padding: 28px 22px;
  border-radius: var(--radius);
  background: var(--paper);
  border: 1px solid var(--line-soft);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.value-num { font-family: var(--serif); font-style: italic; font-size: 22px; color: var(--gold-text); }
.value-card h3 { font-family: var(--serif); font-size: 26px; font-weight: 600; }
.value-card p { font-size: 14px; color: var(--muted); }

/* Work page & project showcase */
.section-head-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px; }
.section-head-link { margin-bottom: clamp(40px, 6vw, 64px); }

.project-showcase { display: flex; flex-direction: column; gap: 24px; }
.featured-project {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: clamp(28px, 5vw, 64px);
  align-items: center;
  padding: clamp(20px, 3vw, 32px);
  border-radius: var(--radius-lg);
  background: var(--paper);
  border: 1px solid var(--line-soft);
  box-shadow: var(--shadow-sm);
}
.featured-visual { border-radius: 20px; overflow: hidden; }
.featured-copy { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; padding-right: clamp(0px, 2vw, 16px); }
.featured-copy h3 { font-family: var(--serif); font-size: clamp(36px, 4vw, 52px); font-weight: 600; line-height: 1; }
.featured-copy p { font-size: 16px; line-height: 1.7; color: #4E4943; }
.featured-copy .includes { margin: 4px 0 8px; }

.project-category { font-size: 12px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gold-text); }
.project-shot { width: 100%; height: 100%; object-fit: cover; display: block; }

/* Browser-style preview (used when a project has no screenshot) */
.browser-preview { border-radius: 16px; overflow: hidden; border: 1px solid var(--line); background: var(--white); }
.bp-bar { display: flex; align-items: center; gap: 6px; padding: 10px 14px; background: var(--cream-2); border-bottom: 1px solid var(--line); }
.bp-bar > span { width: 9px; height: 9px; border-radius: 50%; background: #D4CABD; }
.bp-url { margin-left: 10px; padding: 3px 12px; border-radius: 999px; background: var(--white); font-size: 12px; color: var(--muted); }
.bp-body {
  position: relative;
  aspect-ratio: 16 / 9.5;
  padding: 18px 22px;
  display: flex;
  flex-direction: column;
  color: var(--white);
  background-image:
    radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.16), transparent 45%),
    radial-gradient(circle at 15% 90%, rgba(255, 255, 255, 0.08), transparent 40%);
}
.bp-nav { display: flex; justify-content: space-between; align-items: center; }
.bp-logo { font-family: var(--serif); font-size: 15px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; }
.bp-links { display: flex; gap: 8px; }
.bp-links i { width: 26px; height: 5px; border-radius: 3px; background: rgba(255, 255, 255, 0.45); }
.bp-headline {
  margin: auto 0;
  max-width: 70%;
  font-family: var(--serif);
  font-size: clamp(20px, 2.4vw, 34px);
  line-height: 1.05;
  font-weight: 500;
}
.browser-preview:not(.is-large) .bp-headline { font-size: clamp(16px, 1.6vw, 22px); }
.bp-search {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr)) 64px;
  gap: 6px;
  padding: 6px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.92);
}
.bp-search i { height: 18px; border-radius: 5px; background: #E8E3DB; }
.bp-search b { height: 18px; border-radius: 5px; background: var(--gold); }

.project-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
.project-card {
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--paper);
  border: 1px solid var(--line-soft);
  transition: transform 0.4s var(--ease), box-shadow 0.4s var(--ease);
}
.project-card:hover { transform: translateY(-6px); box-shadow: var(--shadow); }
.project-image { padding: 16px 16px 0; }
.project-body { padding: 20px 22px 22px; display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
.project-body h3 { font-family: var(--serif); font-size: 28px; font-weight: 600; }
.project-body p { font-size: 15px; color: var(--muted); }

.coming-soon {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(32px, 5vw, 64px);
  align-items: center;
  padding: clamp(32px, 5vw, 64px);
  border-radius: var(--radius-lg);
  background: var(--paper);
  border: 1px solid var(--line-soft);
}
.coming-soon-copy { display: flex; flex-direction: column; align-items: flex-start; gap: 18px; }
.coming-soon-copy p:not(.eyebrow) { font-size: 17px; color: #4E4943; max-width: 440px; }
.coming-soon-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.placeholder-card-next { border-color: var(--gold); }
.placeholder-card {
  aspect-ratio: 4 / 3;
  border-radius: var(--radius);
  border: 1.5px dashed var(--line);
  background: var(--cream);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 12px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  color: var(--navy);
}

/* Contact page */
.contact-subtitle { font-size: clamp(30px, 3.4vw, 42px); }
.form-note { font-size: 13px; color: var(--muted); }
.form-note a { color: var(--navy); }

.faq-wrap { max-width: 860px; }
.faq { display: flex; flex-direction: column; gap: 12px; }
.faq-item { border-radius: 18px; background: var(--paper); border: 1px solid var(--line-soft); }
.faq-question {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 64px;
  padding: 18px 22px;
  border: none;
  background: transparent;
  font: inherit;
  font-size: 17px;
  font-weight: 600;
  color: var(--navy);
  text-align: left;
  cursor: pointer;
}
.faq-toggle {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--cream-2);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s var(--ease), background-color 0.3s, color 0.3s;
}
.faq-item.is-open .faq-toggle { transform: rotate(45deg); background: var(--navy); color: var(--gold); }
.faq-answer { padding: 0 22px 22px; font-size: 16px; line-height: 1.7; color: #4E4943; }

/* Privacy page */
.prose { max-width: 760px; display: flex; flex-direction: column; gap: 16px; font-size: 16px; line-height: 1.75; color: #3E3A35; }
.prose h2 { font-size: 30px; margin-top: 20px; }
.prose a { color: var(--navy); font-weight: 600; }

/* 404 */
.not-found { padding: clamp(80px, 14vw, 180px) 0; text-align: center; }
.not-found-inner { display: flex; flex-direction: column; align-items: center; gap: 22px; }
.not-found-code { font-family: var(--serif); font-style: italic; font-size: clamp(96px, 16vw, 180px); line-height: 0.9; color: var(--gold-text); }
.not-found h1 { font-size: clamp(40px, 5vw, 64px); }
.not-found .page-lead { margin: 0 auto; }

@media (max-width: 1080px) {
  .values-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .featured-project { grid-template-columns: 1fr; }
}

@media (max-width: 760px) {
  .intro-split, .story, .mv-grid, .service-detail, .coming-soon { grid-template-columns: 1fr; }
  .service-detail.is-reversed .service-detail-copy { order: 0; }
  .values-grid { grid-template-columns: 1fr 1fr; }
  .project-grid, .featured-project { grid-template-columns: 1fr; }
  .bp-links { display: none; }
  .cta-band { flex-direction: column; align-items: flex-start; }
  .footer-cols { gap: 32px; }
  .chat-label { display: none; }
}


/* Home page logo row */
.section-lead { font-size: 16px; color: var(--muted); }
.logo-wall { display: flex; flex-wrap: wrap; align-items: center; gap: 24px 64px; }
.logo-item {
  display: inline-flex;
  align-items: center;
  min-height: 64px;
  padding: 8px 0;
  text-decoration: none;
  opacity: 0.8;
  transition: opacity 0.3s, transform 0.4s var(--ease);
}
.logo-item:hover { opacity: 1; transform: translateY(-3px); }
.logo-item img { display: block; height: 56px; width: auto; }
.logo-wordmark { font-family: var(--serif); font-size: 34px; font-weight: 600; letter-spacing: 0.06em; }

@media (max-width: 760px) {
  .logo-wall { gap: 20px 40px; }
  .logo-item img { height: 44px; }
}


/* Packages (Services page) */
.packages { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; align-items: stretch; }
.package {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: clamp(28px, 3vw, 40px);
  border-radius: var(--radius-lg);
  background: var(--paper);
  border: 1px solid var(--line-soft);
  transition: transform 0.4s var(--ease), box-shadow 0.4s var(--ease);
}
.package:hover { transform: translateY(-6px); box-shadow: var(--shadow); }
.package .includes { flex: 1; margin-bottom: 8px; }
.package-pages { display: inline-flex; align-items: center; gap: 8px; margin-top: 6px; font-size: 16px; font-weight: 700; color: var(--navy); }
.example-pages { margin-top: 4px; }
.example-title { font-size: 12px; font-weight: 600; color: var(--muted); margin-bottom: 8px; }
.page-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.page-chips li { font-size: 12px; font-weight: 500; padding: 5px 10px; border-radius: 999px; background: var(--cream-2); color: var(--navy); }
.package-extras { margin: 8px 0 20px; padding: 14px 16px; border-radius: 14px; border: 1px dashed var(--line); }
.package-extras .example-title { margin-bottom: 6px; }
.extra-row { display: flex; justify-content: space-between; gap: 12px; font-size: 14px; padding: 3px 0; color: var(--ink); }
.extra-period { color: var(--gold-text); font-weight: 600; }
.package.is-featured .package-pages { color: var(--white); }
.package.is-featured .example-title { color: #B9C0CA; }
.package.is-featured .page-chips li { background: rgba(255, 255, 255, 0.1); color: var(--white); }
.package.is-featured .package-extras { border-color: rgba(255, 255, 255, 0.2); }
.package.is-featured .extra-row { color: var(--white); }
.package.is-featured .extra-period { color: var(--gold); }
.package-name { font-size: 13px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold-text); }
.package-tagline { font-family: var(--serif); font-size: clamp(28px, 2.6vw, 34px); font-weight: 600; line-height: 1.1; }
.package-best { font-size: 15px; color: var(--muted); padding-bottom: 6px; border-bottom: 1px solid var(--line-soft); }
.package.is-featured { background: var(--navy); border-color: var(--navy); color: #C9D0DA; box-shadow: var(--shadow); }
.package.is-featured .package-name, .package.is-featured .includes-title { color: var(--gold); }
.package.is-featured .package-tagline { color: var(--white); }
.package.is-featured .package-best { color: #B9C0CA; border-color: rgba(255, 255, 255, 0.12); }
.package.is-featured .includes li { color: var(--white); }
.package.is-featured .check { background: rgba(255, 255, 255, 0.1); color: var(--gold); }
.package-badge {
  position: absolute;
  top: 20px;
  right: 20px;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--gold);
  color: var(--navy);
  font-size: 12px;
  font-weight: 700;
}
.packages-footer { margin-top: 40px; display: flex; flex-direction: column; align-items: center; gap: 20px; text-align: center; }
.packages-note { max-width: 640px; font-size: 16px; color: #4E4943; }
.back-link { display: inline-flex; align-items: center; gap: 10px; margin-top: 28px; min-height: 44px; font-size: 14px; font-weight: 600; color: var(--navy); text-decoration: none; }
.back-arrow { display: inline-flex; transform: rotate(180deg); transition: transform 0.3s var(--ease); }
.back-link:hover .back-arrow { transform: rotate(180deg) translateX(4px); }
.packages-footer .packages-note { max-width: 640px; }

@media (max-width: 1080px) { .packages { grid-template-columns: 1fr; max-width: 560px; margin: 0 auto; } }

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
  .service-grid .service-card,
  .service-grid .service-card:nth-child(-n + 2) { grid-column: span 1; }
  .service-grid .service-card:last-child { grid-column: span 2; }
  .team { grid-template-columns: repeat(2, minmax(0, 1fr)); }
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
  .service-grid .service-card:last-child { grid-column: span 1; }
  .steps { grid-template-columns: 1fr; gap: 36px; }
  .steps::before { display: none; }
  .team { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .field-row { grid-template-columns: 1fr; }
  .chat-button { padding-right: 6px; gap: 0; }
}
WISP_EOF

echo "Writing src/hooks/useReveal.js"
cat > src/hooks/useReveal.js << 'WISP_EOF'
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Fades elements with the class "reveal" into view as you scroll.
// Runs again every time the page (route) changes.
export default function useReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal:not(.is-visible)");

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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
}
WISP_EOF

echo "Writing src/components/ChatButton.jsx"
cat > src/components/ChatButton.jsx << 'WISP_EOF'
import { Link } from "react-router-dom";
import { company } from "../data.js";
import Icon from "./Icon.jsx";

// Floating "Chat with us" button (bottom-right).
// Opens WhatsApp if a number is set in data.js, otherwise opens the Contact page.
export default function ChatButton() {
  const content = (
    <>
      <span className="chat-icon"><Icon name="chat" size={18} /></span>
      <span className="chat-label">Chat with us</span>
    </>
  );

  if (company.whatsapp) {
    return (
      <a href={`https://wa.me/${company.whatsapp}`} className="chat-button" target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return (
    <Link to="/contact" className="chat-button">
      {content}
    </Link>
  );
}
WISP_EOF

echo "Writing src/components/ContactForm.jsx"
cat > src/components/ContactForm.jsx << 'WISP_EOF'
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { company, quoteOptions } from "../data.js";
import Icon from "./Icon.jsx";

// Paste your Formspree endpoint here to receive messages by email,
// e.g. "https://formspree.io/f/abcdwxyz". Leave empty for demo mode.
const FORM_ENDPOINT = "";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SERVICES = quoteOptions.service;

export default function ContactForm({ quote }) {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [picked, setPicked] = useState([]);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  // Pre-fill the form when someone arrives from the "Get a quote" bar
  useEffect(() => {
    if (!quote) return;
    if (quote.service) setPicked([quote.service]);
    const lines = [
      quote.package && `Package: ${quote.package}`,
      quote.projectType && `Project type: ${quote.projectType}`,
      quote.timeline && `Timeline: ${quote.timeline}`,
    ].filter(Boolean);
    setValues((prev) => ({ ...prev, message: `${lines.join("\n")}\n\n` }));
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
        <textarea name="message" rows={6} placeholder="Tell us about your business and goals" value={values.message} onChange={handleChange} required />
      </label>

      <button type="submit" className="btn btn-navy btn-block" disabled={sending}>
        {sending ? "Sending…" : "Send message"} <Icon name="arrow" size={16} />
      </button>
      <p className="form-note">
        By sending this form you agree to our <Link to="/privacy">privacy policy</Link>.
      </p>
      <p className={`form-status ${status.type}`} role="status" aria-live="polite">
        {status.text}
      </p>
    </form>
  );
}
WISP_EOF

echo "Writing src/components/Footer.jsx"
cat > src/components/Footer.jsx << 'WISP_EOF'
import { Link } from "react-router-dom";
import { company, navLinks, services } from "../data.js";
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
            <p className="footer-about">
              A boutique digital studio crafting websites, software, ads, marketing and content.
            </p>
          </div>

          <div className="footer-cols">
            <nav className="footer-col" aria-label="Pages">
              <p className="footer-heading">Pages</p>
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to}>{link.label}</Link>
              ))}
            </nav>
            <nav className="footer-col" aria-label="Services">
              <p className="footer-heading">Services</p>
              {services.map((service) => (
                <Link key={service.id} to={`/services#${service.id}`}>{service.title}</Link>
              ))}
            </nav>
            <div className="footer-col">
              <p className="footer-heading">Contact</p>
              <a href={`mailto:${company.email}`}>{company.email}</a>
              <span>{company.phone}</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} {company.name}. All rights reserved.</p>
          <Link to="/privacy">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}
WISP_EOF

echo "Writing src/components/Header.jsx"
cat > src/components/Header.jsx << 'WISP_EOF'
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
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
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the page changes
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="container nav" aria-label="Main">
        <Link to="/" className="logo" aria-label={`${company.name} home`}>
          <Logo />
        </Link>

        <div className={`nav-links ${menuOpen ? "open" : ""}`} id="nav-links">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => `nav-link ${isActive ? "is-active" : ""}`}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-navy nav-cta-mobile">
            Book a call
          </Link>
        </div>

        <div className="nav-right">
          <Link to="/contact" className="btn btn-navy btn-icon-end nav-cta">
            Book a call
            <span className="btn-icon-box"><Icon name="calendar" size={16} /></span>
          </Link>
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
  code: <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
  phone: <path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5z" />,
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

echo "Writing src/components/Packages.jsx"
cat > src/components/Packages.jsx << 'WISP_EOF'
import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

// Package cards for one service. "Get a quote" opens the Contact page
// with the chosen service and package already filled in.
export default function Packages({ service }) {
  const { packages, extras = [] } = service;

  return (
    <div className="packages">
      {packages.map((pkg) => (
        <article key={pkg.id} className={`package reveal ${pkg.featured ? "is-featured" : ""}`}>
          {pkg.featured && <span className="package-badge">Most popular</span>}
          <p className="package-name">{pkg.name}</p>
          <h3 className="package-tagline">{pkg.tagline}</h3>
          <p className="package-best">{pkg.bestFor}</p>

          <p className="package-pages">
            <Icon name="layers" size={16} /> {pkg.scope}
          </p>

          <p className="includes-title">What's included</p>
          <ul className="includes">
            {pkg.includes.map((item) => (
              <li key={item}>
                <span className="check" aria-hidden="true"><Icon name="check" size={14} /></span>
                {item}
              </li>
            ))}
          </ul>

          {extras.length > 0 && (
            <div className="package-extras">
              <p className="example-title">Ongoing costs</p>
              {extras.map((extra) => (
                <p className="extra-row" key={extra.label}>
                  <span>{extra.label}</span>
                  <span className="extra-period">{extra.period}</span>
                </p>
              ))}
            </div>
          )}

          <Link
            to="/contact"
            state={{ quote: { service: service.quoteName, package: `${service.packageTitle || service.title} — ${pkg.name} package` } }}
            className={`btn btn-block ${pkg.featured ? "btn-gold" : "btn-navy"}`}
          >
            Get a quote <Icon name="arrow" size={16} />
          </Link>
        </article>
      ))}
    </div>
  );
}
WISP_EOF

echo "Writing src/components/Projects.jsx"
cat > src/components/Projects.jsx << 'WISP_EOF'
// Project cards used on the Home page ("Recent work") and the Work page.
import { projects } from "../data.js";
import Icon from "./Icon.jsx";

// A screenshot if the project has one, otherwise a styled browser preview
function ProjectPreview({ project, large = false }) {
  if (project.image) {
    return <img className="project-shot" src={project.image} alt={`${project.title} website`} />;
  }

  return (
    <div className={`browser-preview ${large ? "is-large" : ""}`} aria-hidden="true">
      <div className="bp-bar">
        <span></span><span></span><span></span>
        <div className="bp-url">{project.linkLabel || project.title}</div>
      </div>
      <div className="bp-body" style={{ background: project.color || "#0E1A2B" }}>
        <div className="bp-nav">
          <span className="bp-logo">{project.title}</span>
          <span className="bp-links"><i></i><i></i><i></i></span>
        </div>
        <p className="bp-headline">{project.headline || project.title}</p>
        <div className="bp-search"><i></i><i></i><i></i><b></b></div>
      </div>
    </div>
  );
}

function VisitLink({ project }) {
  if (!project.link) return null;
  return (
    <a href={project.link} className="btn btn-navy" target="_blank" rel="noopener noreferrer">
      Visit website <Icon name="arrow" size={16} />
    </a>
  );
}

export function FeaturedProject({ project }) {
  return (
    <article className="featured-project reveal">
      <div className="featured-visual">
        <ProjectPreview project={project} large />
      </div>
      <div className="featured-copy">
        <span className="project-category">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.text}</p>
        {project.highlights && (
          <ul className="includes">
            {project.highlights.map((item) => (
              <li key={item}>
                <span className="check" aria-hidden="true"><Icon name="check" size={14} /></span>
                {item}
              </li>
            ))}
          </ul>
        )}
        <VisitLink project={project} />
      </div>
    </article>
  );
}

export function ProjectCard({ project }) {
  return (
    <article className="project-card reveal">
      <div className="project-image">
        <ProjectPreview project={project} />
      </div>
      <div className="project-body">
        <span className="project-category">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.text}</p>
        {project.link && (
          <a href={project.link} className="text-link" target="_blank" rel="noopener noreferrer">
            Visit website <Icon name="arrow" size={14} />
          </a>
        )}
      </div>
    </article>
  );
}

// First project large, the rest in a grid. Pass "limit" to show fewer.
export default function ProjectShowcase({ limit }) {
  const list = limit ? projects.slice(0, limit) : projects;
  if (list.length === 0) return null;
  const [first, ...rest] = list;

  return (
    <div className="project-showcase">
      <FeaturedProject project={first} />
      {rest.length > 0 && (
        <div className="project-grid">
          {rest.map((project) => (
            <ProjectCard project={project} key={project.title} />
          ))}
        </div>
      )}
    </div>
  );
}

// Row of clickable project logos for the Home page.
// Clicking a logo opens the project's live website in a new tab.
export function LogoWall() {
  if (projects.length === 0) return null;

  return (
    <div className="logo-wall">
      {projects.map((project) => {
        const mark = project.logo ? (
          <img src={project.logo} alt={`${project.title} logo`} />
        ) : (
          <span className="logo-wordmark" style={{ color: project.color || "#0E1A2B" }}>
            {project.title}
          </span>
        );

        return project.link ? (
          <a
            key={project.title}
            href={project.link}
            className="logo-item reveal"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} (opens the website in a new tab)`}
          >
            {mark}
          </a>
        ) : (
          <div key={project.title} className="logo-item reveal">{mark}</div>
        );
      })}
    </div>
  );
}
WISP_EOF

echo "Writing src/components/ScrollManager.jsx"
cat > src/components/ScrollManager.jsx << 'WISP_EOF'
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { company, pageTitles } from "../data.js";

// On every page change: scroll to the top (or to a #section if the link has one)
// and update the browser tab title.
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const title = pageTitles[pathname];
    document.title = title ? `${title} — ${company.name}` : `${company.name} — ${company.tagline}`;

    if (hash) {
      // Wait a moment so the new page has rendered before scrolling
      const timer = setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}
WISP_EOF

echo "Writing src/components/Sections.jsx"
cat > src/components/Sections.jsx << 'WISP_EOF'
// Reusable building blocks shared by several pages.
import { Link } from "react-router-dom";
import { services, steps, team } from "../data.js";
import Icon from "./Icon.jsx";

// Top banner for inner pages (Services, About, Work, Contact…)
export function PageHero({ eyebrow, title, highlight, text }) {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        <p className="eyebrow reveal">{eyebrow}</p>
        <h1 className="page-title reveal">
          {title} {highlight && <span className="gold">{highlight}</span>}
        </h1>
        {text && <p className="page-lead reveal">{text}</p>}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, highlight, center = false, children }) {
  return (
    <div className={`section-head reveal ${center ? "section-head-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>
        {title} {highlight && <span className="gold">{highlight}</span>}
      </h2>
      {children}
    </div>
  );
}

export function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map((service) => (
        <article className="service-card reveal" key={service.id}>
          <span className="service-icon"><Icon name={service.icon} size={22} /></span>
          <h3>{service.title}</h3>
          <p>{service.text}</p>
          <Link to={`/services#${service.id}`} className="text-link">
            Learn more <Icon name="arrow" size={14} />
          </Link>
        </article>
      ))}
    </div>
  );
}

export function ProcessSteps() {
  return (
    <ol className="steps">
      {steps.map((step, index) => (
        <li className="step reveal" key={step.title}>
          <span className="step-num">{String(index + 1).padStart(2, "0")}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function TeamGrid() {
  return (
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
  );
}

// Navy call-to-action band used at the bottom of pages
export function CtaBand({
  title = "Ready to",
  highlight = "rise?",
  text = "Tell us about your business and we'll come back with ideas and a clear quote.",
}) {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-band reveal">
          <div>
            <h2>
              {title} <span className="gold-light">{highlight}</span>
            </h2>
            <p>{text}</p>
          </div>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-gold">
              Start a project <Icon name="arrow" size={16} />
            </Link>
            <Link to="/services" className="btn btn-ghost-light">Our services</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
WISP_EOF

echo "Writing src/pages/About.jsx"
cat > src/pages/About.jsx << 'WISP_EOF'
import { about, values } from "../data.js";
import { CtaBand, PageHero, SectionHead, TeamGrid } from "../components/Sections.jsx";

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Light. Refined."
        highlight="Always a level higher."
        text="We're a boutique digital studio built on a passion for technology and great design."
      />

      <section className="section section-tight">
        <div className="container story">
          <div className="story-label reveal">
            <p className="eyebrow">Our story</p>
          </div>
          <div className="story-text reveal">
            {about.story.map((paragraph) => (
              <p key={paragraph.slice(0, 20)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container mv-grid">
          <article className="mv-card reveal">
            <p className="eyebrow">Our mission</p>
            <p className="mv-text">{about.mission}</p>
          </article>
          <article className="mv-card mv-card-dark reveal">
            <p className="eyebrow">Our vision</p>
            <p className="mv-text">{about.vision}</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Our values" title="What we" highlight="stand for." />
          <div className="values-grid">
            {values.map((value, index) => (
              <article className="value-card reveal" key={value.title}>
                <span className="value-num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <SectionHead eyebrow="Our team" title="The people" highlight="behind Wisp." />
          <TeamGrid />
        </div>
      </section>

      <CtaBand title="Let's build something" highlight="together." />
    </>
  );
}
WISP_EOF

echo "Writing src/pages/Contact.jsx"
cat > src/pages/Contact.jsx << 'WISP_EOF'
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { company, faqs } from "../data.js";
import ContactForm from "../components/ContactForm.jsx";
import Icon from "../components/Icon.jsx";
import { PageHero, SectionHead } from "../components/Sections.jsx";

function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq">
      {faqs.map((item, index) => {
        const isOpen = open === index;
        return (
          <div className={`faq-item reveal ${isOpen ? "is-open" : ""}`} key={item.q}>
            <button
              type="button"
              className="faq-question"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              {item.q}
              <span className="faq-toggle" aria-hidden="true"><Icon name="plus" size={18} /></span>
            </button>
            {isOpen && <p className="faq-answer">{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
}

export default function Contact() {
  const location = useLocation();
  const quote = location.state?.quote ?? null;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Ready to"
        highlight="rise?"
        text="Tell us about your business and what you need. We'll get back to you with ideas and a clear quote."
      />

      <section className="section section-tight">
        <div className="container contact-grid">
          <div className="contact-copy reveal">
            <h2 className="contact-subtitle">Let's talk about your project.</h2>
            <p className="contact-lead">
              Fill in the form, or reach us directly. Every message is read by our team.
            </p>
            <div className="contact-cards">
              <a href={`mailto:${company.email}`} className="contact-card">
                <span className="quick-icon"><Icon name="mail" size={16} /></span>
                <span>
                  <span className="contact-card-label">Email</span>
                  <span className="contact-card-value">{company.email}</span>
                </span>
              </a>
              <div className="contact-card">
                <span className="quick-icon"><Icon name="phone" size={16} /></span>
                <span>
                  <span className="contact-card-label">Phone</span>
                  <span className="contact-card-value">{company.phone}</span>
                </span>
              </div>
              {company.whatsapp && (
                <a href={`https://wa.me/${company.whatsapp}`} className="contact-card" target="_blank" rel="noopener noreferrer">
                  <span className="quick-icon"><Icon name="chat" size={16} /></span>
                  <span>
                    <span className="contact-card-label">WhatsApp</span>
                    <span className="contact-card-value">Chat with us</span>
                  </span>
                </a>
              )}
            </div>
          </div>

          <ContactForm quote={quote} />
        </div>
      </section>

      <section className="section section-cream">
        <div className="container faq-wrap">
          <SectionHead eyebrow="FAQ" title="Questions," highlight="answered." center />
          <Faq />
        </div>
      </section>
    </>
  );
}
WISP_EOF

echo "Writing src/pages/Home.jsx"
cat > src/pages/Home.jsx << 'WISP_EOF'
import { Link } from "react-router-dom";
import { about, projects } from "../data.js";
import Hero from "../components/Hero.jsx";
import Icon from "../components/Icon.jsx";
import { LogoWall } from "../components/Projects.jsx";
import { CtaBand, ProcessSteps, SectionHead, ServiceCards } from "../components/Sections.jsx";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="What we do" title="Everything your brand needs," highlight="in one team." />
          <ServiceCards />
        </div>
      </section>

      {projects.length > 0 && (
        <section className="section section-cream">
          <div className="container">
            <div className="section-head-row">
              <SectionHead eyebrow="Our work" title="Brands we've" highlight="helped rise.">
                <p className="section-lead">Click a logo to visit the website.</p>
              </SectionHead>
              <Link to="/work" className="text-link section-head-link reveal">
                See project details <Icon name="arrow" size={14} />
              </Link>
            </div>
            <LogoWall />
          </div>
        </section>
      )}

      <section className="section">
        <div className="container intro-split">
          <div className="reveal">
            <p className="eyebrow">Who we are</p>
            <h2>
              A small studio with a <span className="gold">big passion.</span>
            </h2>
          </div>
          <div className="intro-copy reveal">
            <p>{about.story[0]}</p>
            <p>{about.story[2]}</p>
            <Link to="/about" className="text-link">
              Meet the team <Icon name="arrow" size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Simple, clear and" highlight="done with care." center />
          <ProcessSteps />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
WISP_EOF

echo "Writing src/pages/NotFound.jsx"
cat > src/pages/NotFound.jsx << 'WISP_EOF'
import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container not-found-inner">
        <p className="not-found-code">404</p>
        <h1>
          This page drifted <span className="gold">away.</span>
        </h1>
        <p className="page-lead">
          The page you're looking for doesn't exist or has moved. Let's get you back on track.
        </p>
        <div className="hero-actions">
          <Link to="/" className="btn btn-navy">
            Back to home <Icon name="arrow" size={16} />
          </Link>
          <Link to="/contact" className="btn btn-outline">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
WISP_EOF

echo "Writing src/pages/Privacy.jsx"
cat > src/pages/Privacy.jsx << 'WISP_EOF'
import { company } from "../data.js";
import { PageHero } from "../components/Sections.jsx";

// A simple starter privacy policy. Review it (ideally with a lawyer) and update
// the placeholders in [brackets] before your site goes live.
export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy" highlight="policy." text="Last updated: [Date]" />

      <section className="section section-tight">
        <div className="container prose reveal">
          <p>
            This policy explains how {company.name} ("we", "us") collects and uses your personal
            information when you visit our website or contact us.
          </p>

          <h2>Information we collect</h2>
          <p>
            When you fill in our contact form, we collect your name, email address, the services
            you're interested in and the message you send us. We don't collect any other personal
            information through this website.
          </p>

          <h2>How we use it</h2>
          <p>
            We use your information only to reply to your message, prepare a quote and communicate
            with you about your project. We don't sell or share your information with anyone for
            their marketing.
          </p>

          <h2>Third-party services</h2>
          <p>
            Our contact form may be processed by a form service such as [Formspree], and our
            website uses Google Fonts. These services may process basic technical data, such as
            your IP address, to work properly.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep your messages only for as long as needed to respond to you and manage our work
            together, unless the law requires us to keep them longer.
          </p>

          <h2>Your rights</h2>
          <p>
            You can ask us at any time to see, correct or delete the personal information we hold
            about you. Just email us at <a href={`mailto:${company.email}`}>{company.email}</a>.
          </p>

          <h2>Contact</h2>
          <p>
            If you have any questions about this policy, contact us at{" "}
            <a href={`mailto:${company.email}`}>{company.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
WISP_EOF

echo "Writing src/pages/ServicePackages.jsx"
cat > src/pages/ServicePackages.jsx << 'WISP_EOF'
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { company, services } from "../data.js";
import Icon from "../components/Icon.jsx";
import Packages from "../components/Packages.jsx";
import { CtaBand, PageHero } from "../components/Sections.jsx";
import NotFound from "./NotFound.jsx";

// One page per service, e.g. /services/websites, with that service's packages.
export default function ServicePackages() {
  const { serviceId } = useParams();
  const service = services.find((s) => s.id === serviceId);

  useEffect(() => {
    if (service) document.title = `${service.packageTitle || service.title} Packages — ${company.name}`;
  }, [service]);

  if (!service) return <NotFound />;

  const others = services.filter((s) => s.id !== service.id);
  const name = service.packageTitle || service.title;
  const billing = service.extras?.length
    ? service.extras.map((e) => `${e.label.toLowerCase()} (${e.period})`).join(" and ")
    : null;

  return (
    <>
      <PageHero
        eyebrow={`${name} packages`}
        title={name}
        highlight="packages."
        text={service.intro}
      />

      <div className="container">
        <Link to="/services" className="back-link reveal">
          <span className="back-arrow" aria-hidden="true"><Icon name="arrow" size={14} /></span>
          All services
        </Link>
      </div>

      <section className="section section-tight">
        <div className="container">
          <Packages service={service} />

          <div className="packages-footer reveal">
            <p className="packages-note">
              {billing && <>Ongoing costs for these packages: {billing}. </>}
              Not sure which package fits? We'll help you choose.
            </p>
            <Link
              to="/contact"
              state={{ quote: { service: service.quoteName } }}
              className="btn btn-navy"
            >
              Start your project <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <p className="eyebrow reveal">Other services</p>
          <nav className="service-tabs reveal" aria-label="Other services">
            {others.map((s) => (
              <Link key={s.id} to={`/services/${s.id}`} className="service-tab">
                <Icon name={s.icon} size={16} /> {s.packageTitle || s.title} packages
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
WISP_EOF

echo "Writing src/pages/Services.jsx"
cat > src/pages/Services.jsx << 'WISP_EOF'
import { Link } from "react-router-dom";
import { services } from "../data.js";
import Icon from "../components/Icon.jsx";
import { CtaBand, PageHero, ProcessSteps, SectionHead } from "../components/Sections.jsx";

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything your brand needs,"
        highlight="in one team."
        text="Websites, software systems, ads, marketing and content — designed, built and grown by one team, so everything feels like one brand."
      />

      {/* Jump links */}
      <div className="container">
        <nav className="service-tabs reveal" aria-label="Services on this page">
          {services.map((service) => (
            <Link key={service.id} to={`/services#${service.id}`} className="service-tab">
              <Icon name={service.icon} size={16} /> {service.title}
            </Link>
          ))}
        </nav>
      </div>

      <section className="section section-tight">
        <div className="container service-details">
          {services.map((service, index) => (
            <article
              id={service.id}
              key={service.id}
              className={`service-detail reveal ${index % 2 === 1 ? "is-reversed" : ""}`}
            >
              <div className="service-detail-copy">
                <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
                <h2>{service.title}</h2>
                <p className="service-intro">{service.intro}</p>
                <Link to={`/services/${service.id}`} className="btn btn-navy">
                  See packages offered <Icon name="arrow" size={16} />
                </Link>
              </div>

              <div className="service-detail-card">
                <span className="service-icon service-icon-lg"><Icon name={service.icon} size={28} /></span>
                <p className="includes-title">What's included</p>
                <ul className="includes">
                  {service.includes.map((item) => (
                    <li key={item}>
                      <span className="check" aria-hidden="true"><Icon name="check" size={14} /></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Simple, clear and" highlight="done with care." center />
          <ProcessSteps />
        </div>
      </section>

      <CtaBand title="Not sure what you" highlight="need?" text="Tell us about your business and goals. We'll recommend the right mix of services for you." />
    </>
  );
}
WISP_EOF

echo "Writing src/pages/Work.jsx"
cat > src/pages/Work.jsx << 'WISP_EOF'
import { Link } from "react-router-dom";
import { projects, services } from "../data.js";
import Icon from "../components/Icon.jsx";
import ProjectShowcase from "../components/Projects.jsx";
import { CtaBand, PageHero } from "../components/Sections.jsx";

export default function Work() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Projects we're"
        highlight="proud of."
        text="A look at the websites, software, visuals and campaigns we create for our clients."
      />

      <section className="section section-tight">
        <div className="container">
          {projects.length > 0 ? (
            <ProjectShowcase />
          ) : (
            <div className="coming-soon reveal">
              <div className="coming-soon-copy">
                <p className="eyebrow">Coming soon</p>
                <h2>
                  Our portfolio is <span className="gold">taking shape.</span>
                </h2>
                <p>
                  We're working on our first projects right now. Want yours to be one of the first
                  featured here? Let's talk.
                </p>
                <Link to="/contact" className="btn btn-navy">
                  Start your project <Icon name="arrow" size={16} />
                </Link>
              </div>
              <div className="coming-soon-grid" aria-hidden="true">
                {services.map((service) => (
                  <div className="placeholder-card" key={service.id}>
                    <span className="service-icon"><Icon name={service.icon} size={20} /></span>
                    <span>{service.title}</span>
                  </div>
                ))}
                <div className="placeholder-card placeholder-card-next">
                  <span className="service-icon"><Icon name="plus" size={20} /></span>
                  <span>Your project</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaBand title="Your project could be" highlight="next." />
    </>
  );
}
WISP_EOF

echo "Writing public/work/itravel-logo.png"
base64 -d > public/work/itravel-logo.png << 'WISP_EOF'
iVBORw0KGgoAAAANSUhEUgAABIgAAAEICAYAAAA0pM+8AADLlUlEQVR4Xu396bc8X3bXdwbtHvCE
7W53t7ENUkEJNEslhvbiQf/n9sMeDHRpVkkqISwEFrYxGBs8gE2v16/ys2pXVOa9mXnjxInI3O+1
YmV+773fzBjOsPfn7L3Pn/q5v/FXl6ZpmqZpmqZpmqZpmuZ9+d+976U3TdM0TdM0TdM0TdM0aIGo
aZqmaZqmaZqmaZrmzWmBqGmapmmapmmapmma5s1pgahpmqZpmqZpmqZpmubNaYGoaZqmaZqmaZqm
aZrmzWmBqGmapmmapmmapmma5s1pgahpmqZpmqZpmqZpmubNaYGoaZqmaZqmaZqmaZrmzWmBqGma
pmmapmmapmma5s1pgahpmqZpmqZpmqZpmubNaYGoaZqmaZqmaZqmaZrmzWmBqGmapmmapmmapmma
5s1pgahpmqZpmqZpmqZpmubNaYGoaZqmaZqmaZqmaZrmzWmBqGmapmmapmmapmma5s1pgahpmqZp
mqZpmqZpmubNaYGoaZqmaZqmaZqmaZrmzWmBqGmapmmapmmapmma5s1pgahpmqZpmqZpmqZpmubN
aYGoaZqmaZqmaZqmaZrmzWmBqGmapmmapmmapmma5s1pgahpmqZpmqZpmqZpmubN+d+/+fWfmf/D
siz/x2VZ/rVl+Ubo+1PL8s3zzOHn3vs7v/fe3/j5tb/N5+BfLcvyv5XjXy7L8i+W5Ude/9fyM3+L
+n/y+/9lWZb/6fKZTdM0TdM0TdM0TdMckBaIzoXn9e8sy/JvL8vyby7L8qeXZfk/XcSfiEBEI0cE
pH+9/NvPHD4nf+cz8vcRmgg9BJ4IQ//zReT5H5flm4Pg42cOwpG/xfr/+bt/tizLf395zXsCVNM0
TdM0TdM0TdM0B6EFovPw7y3L8u8vy/J/WZbl370iEokAIv4QjKr4EyHJzyIo5b1/E5Dyf3wGIvQQ
f4hA//xyVLGH+OMQIRSByGuNHPL3/3RZln+yLMt/d3n1Pv9umqZpmqZpmqZpmuYAtEB0XETzEHeI
Qf/nZflGICIOeR+B6N9Ylm8OAk8EoohDXv08AlHEobxGGLoHghGx53+4HN5XgUikEfxdoo4IR/6O
MFSPf3wRiPJKLCJAdVRR0zRN0zRN0zRN00yiBaL5iPqRMkboIeZE0PHvP3NJKYsglPSyf+sS+UPk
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
IPZYhaSIUtQ5ABGIiEMJ3XbfzrR9bPM1YoBuwasbWulnZ2ftiLw661XOs0LIESmbyB5ijnnMQkfE
Ia+EIZEm0iFTsDQrhXA/EkGUyAzzQwQiwlAViMyfZ6A61K+I8fWo4txIXtEB8xz1sWYsZ1sEaB6n
zu9bk7myaYbRAtEcrLYwqIXjEkYYugQjYYPZDUNdDsa014hEjOoY1jUnPiuxtbgaEuI5SkSKE58V
w5oDawCLKJaCotmqMD93H4TIEYiqSJTQSw6Bo/Pam6Zpjo3xXF48UcdiR523zFERiWrB33XNCXNK
ao2ZL3yWwzyReYEQ9Y6CRNM0TdM0zXBaIJqLyCHCCBHE6qqVVYdwfP8mDqlbZCU2YlEEo2psp/hn
CtgSj1KXJMa4z/S+pnE8A8M8RUFT7yUr/xGMUlgvu/IQwmLoRwzyyugnkKWgpc/N7ksRj85WwLNp
muZdyW6eFj3MOZmHvKbuUuanzEU1V78WzkwthaSxZG5omqZpmqZpBtEC0XyIKSm2XLGySiwiDmX3
s+yEFsEoRT8j/GRL7+yi4ucRnCIQ5TWFQ++BoV53kEkNoOw2VCOIsj1nVn8JQPVIcdG8Sh/IdrhN
0zTN+cluc03TNE3TNM2JaIHouBBlEm2jDo/Us6ShRSCK+FMFokQMEYmIQfmb/LtGFPl9hKKkqSG7
PBGvRAwRcBIN5JzWAtG1CKIIRKKEiEBEIq85/LtpmqZpmqZpmqZpmgPQAtF5EHGTrX5T6DPRQNkq
2WuihxJNRADys9Qs8lr/LlsO+3kKX0cgSjQQkciKsBQwR3aM8XMiUgSi9f/zdylCXVPMXrG4Y9M0
TdM0TdM0TdOclhaIzgXBJoU6IwClMHW2zUwdIj/3PsJPClX7+bW/zecgW0rXotOpK5TX7EJWt+vN
39cIJJFEhKIWhZqmaZqmaZqmaZrmoLRAdF4INY6maZqmaZqmaZqmaZovsd5itmmapmmapmmapmma
pnkzWiBqmqZpmqZpmqZpmqZ5c1ogapqmaZqmaZqmaZqmeXNaIGqapmmapmmapmmapnlzWiBqmqZp
mqZpmqZpmqZ5c1ogapqmaZqmaZqmaZqmeXNaIGqapmmapmmapmmapnlzWiBqmqZpmqZpmqZpmqZ5
c1ogapqmaZqmaZqmaZqmeXNaIGqapmmapmmapmmapnlzWiBqmqZpmqZpmqZpmqZ5c1ogapqmaZqm
aZqmaZqmeXNaIGqapmmapmmapmmapnlzWiBqmqZpmqZpmqZpmqZ5c1ogapqmaZqmaZqmaZqmeXNa
IGqapmmapmmapmmapnlzWiBqmqZpmqZpmqZpmqZ5c1ogapqmaZqmaZqmaZqmeXNaIGqapmmapmma
pmmapnlzWiBqmqZpmqZpmqZpmqZ5c1ogapqmaZqmaZqmaZqmeXNaIGqapmmapmmapmmapnlz/v+y
34unPeAX0gAAAABJRU5ErkJggg==
WISP_EOF

rm -f vercel.json src/App.css data.js public/work/itravel-logo.svg src/components/About.jsx src/components/Services.jsx src/components/Process.jsx src/components/Team.jsx src/components/Contact.jsx

if [ ! -d node_modules/react-router-dom ]; then
  echo ""
  echo "Installing React Router..."
  npm install react-router-dom@^6.28.0
fi

echo ""
echo "Done! Each service now has its own packages page."
echo "Next: npm run dev   then   git add . && git commit -m \"Service packages pages\" && git push"