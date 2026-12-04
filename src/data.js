// All the website's text content in one place.
// Edit here to update the site — no need to touch the components.

export const company = {
  name: "Wisp Digital",
  tagline: "Effortlessly elevated.",
  email: "admin@hellowispdigital.com",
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
  { icon: "support", title: "Ongoing care", text: "Updates and support after launch" },
];

// Services: short text for cards, plus details for the Services page
export const services = [
  {
    id: "websites",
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
      "Updates and support after launch",
    ],
  },
  {
    id: "software",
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
      "Maintenance, updates and support",
    ],
  },
  {
    id: "ads",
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
  },
  {
    id: "marketing",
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
  },
  {
    id: "content",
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

// Your projects for the Work page. While this list is empty, the page shows "coming soon".
// Example:
// { title: "Bloom Café website", category: "Website", text: "A warm, mobile-first site for a local café.", image: "/work/bloom.jpg", link: "https://..." }
export const projects = [];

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
    a: "We stay with you. We can handle updates, fixes and new content so your site keeps working well.",
  },
  {
    q: "How do we get started?",
    a: "Send us a message through the contact form or the chat button. We'll reply, ask a few questions about your business, and then send ideas and a quote.",
  },
];
