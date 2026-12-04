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
