// All the website's text content in one place.
// Edit here to update the site — no need to touch the components.

export const company = {
  name: "Wisp Digital",
  tagline: "Effortlessly elevated.",
  email: "admin@thewispdigital.com",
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
  projectType: ["New website", "Software subscription", "Website redesign", "Online store", "Landing page", "Marketing only"],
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
        bestFor: "Growing businesses and established companies.",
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
    text: "Ready-to-use business systems you subscribe to monthly — bookings, records, staff, billing and more in one place.",
    intro:
      "Run your business on a system that's ready to use. You don't buy the software — you subscribe monthly, and we handle hosting, updates and security while you focus on your customers.",
    includes: [
      "Monthly subscription — no big upfront cost",
      "Your own private, secure workspace",
      "Online booking and customer portal",
      "Records, billing and inventory in one place",
      "Staff accounts with different access levels",
      "Hosting, updates and security included",
    ],
    // Software is sold as a monthly subscription, so it shows "plans" instead of "packages"
    subscription: true,
    planWord: "plan",
    ctaLabel: "Request a demo",
    quoteName: "Software system",
    howItWorks: [
      { icon: "calendar", title: "Billed monthly", text: "Subscribe to the plan that fits your business — no software to buy." },
      { icon: "layers", title: "Your private workspace", text: "Your customers, staff and records are kept separate and secure." },
      { icon: "support", title: "We run it for you", text: "Hosting, updates and security are part of your subscription." },
    ],
    extras: [
      { label: "Subscription", period: "billed monthly" },
      { label: "Hosting and updates", period: "included" },
    ],
    note: "All plans are billed monthly, with hosting, updates and security included.",
    packages: [
      {
        id: "starter",
        name: "Starter",
        tagline: "Get your business organized",
        bestFor: "Small businesses moving from paper records and spreadsheets.",
        scope: "Core business tools",
        includes: [
          "Business dashboard",
          "Appointment and booking calendar — no double bookings",
          "Customer records",
          "Automatic reminders for customers",
          "Billing, digital invoices and receipts",
          "Staff accounts with access levels",
        ],
      },
      {
        id: "business",
        name: "Business",
        tagline: "The complete business system",
        bestFor: "Businesses that want every part of their operations in one place.",
        featured: true,
        scope: "All features",
        includes: [
          "Everything in Starter",
          "Customer portal — online booking, profiles, records, bills and notifications",
          "Detailed records and history for every customer",
          "Staff attendance — clock-in/out, breaks, overtime and timesheets",
          "Staff management — schedules, leave requests and permissions",
          "Inventory — stock levels, low-stock and expiry alerts, suppliers",
          "Reports and analytics — revenue, bookings, customers and attendance",
          "Different roles for owners, managers and staff",
        ],
      },
      {
        id: "enterprise",
        name: "Enterprise",
        tagline: "Tailored to your business",
        bestFor: "Larger businesses with special requirements.",
        scope: "Custom setup",
        includes: [
          "Everything in Business",
          "Connected to your business website",
          "Custom features for your workflow",
          "Help moving your existing records",
          "Onboarding and staff training",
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

// Team members. Click a card on the About page to open their profile.
// - photo: optional, e.g. "/team/crizel.jpg" (put the image in /public/team)
// - bio: a short introduction shown in the profile
// - skills: shown as tags in the profile
// - links: optional, e.g. [{ label: "LinkedIn", url: "https://linkedin.com/in/..." }]
export const team = [
  {
    name: "Crizel",
    photo: "/team/crizel.jpg",
    role: "Founder · Lead Developer",
    bio: "Crizel founded Wisp Digital and builds every website and software system the team delivers — turning ideas into fast, reliable and beautiful digital products.",
    skills: ["Web development", "Software systems", "React", "Project leadership"],
    links: [],
  },
  {
    name: "Loraine",
    photo: "/team/loraine.jpg",
    role: "Co-Founder · Graphic & Visual Designer",
    bio: "Loraine co-founded Wisp Digital and leads its visual side — from brand visuals to ad creatives — making sure everything the team creates looks polished and on-brand.",
    skills: ["Graphic design", "Brand visuals", "Ad creatives", "Social media graphics"],
    links: [],
  },
  {
    name: "Rex",
    photo: "/team/rex.jpg",
    role: "Social Media Specialist",
    bio: "Rex manages social media for Wisp Digital and its clients, creating the posts, reels and vlogs that help brands grow their audience.",
    skills: ["Social media", "Content creation", "Reels and vlogs"],
    links: [],
  },
  {
    name: "Genievive",
    photo: "/team/genievive.jpg",
    role: "Marketing Executive",
    bio: "Genievive plans and runs marketing campaigns and works closely with clients, turning attention into real customers.",
    skills: ["Marketing campaigns", "Client communication", "Sales support"],
    links: [],
  },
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
  {
    title: "Offbeatz",
    category: "Online shop",
    text: "An online streetwear shop for the Offbeatz brand — shoppers browse the latest drops by category and order shirts, caps, hoodies and jerseys in a few taps.",
    highlights: ["Online shop with shopping bag", "Shop by category", "Chat with the store"],
    link: "https://offbeatz-shop.onrender.com",
    linkLabel: "offbeatz-shop.onrender.com",
    image: "",
    logo: "/work/offbeatz-logo.png",
    color: "#140C0A",
    headline: "Built different.",
  },
];

export const faqs = [
  {
    q: "How long does a website take?",
    a: "It depends on the size of the project. A simple landing page is quicker than a full business website. We'll give you a clear timeline with your quote.",
  },
  {
    q: "Do I buy the software system?",
    a: "No. Our software systems are monthly subscriptions. You pay monthly to use the platform, and we take care of hosting, updates and security. Your business information is kept in its own private, secure workspace.",
  },
  {
    q: "Can the system be adjusted for my business?",
    a: "Yes. Our Enterprise plan includes custom features and a connection to your website. Tell us how your business works and we'll suggest the right setup.",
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
