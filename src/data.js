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
