import { Link } from "react-router-dom";
import { about, projects, services, team, values } from "../data.js";
import Icon from "../components/Icon.jsx";
import { CtaBand, SectionHead, TeamGrid } from "../components/Sections.jsx";

// Why work with a new studio — honest reasons, no made-up numbers
const reasons = [
  {
    icon: "team",
    title: "Founder-led, always",
    text: "The people who start your project are the people who finish it. No hand-offs, no junior teams.",
  },
  {
    icon: "chat",
    title: "A direct line to us",
    text: "Message us on WhatsApp or email and talk straight to the person doing the work.",
  },
  {
    icon: "code",
    title: "Modern from day one",
    text: "We build with today's tools, so your website and systems are fast, secure and easy to grow.",
  },
  {
    icon: "growth",
    title: "Founding client rates",
    text: "As a new studio, our first clients get special rates — and our full attention.",
  },
];

const valueIcons = ["design", "layers", "growth", "support", "team"];

export default function About() {
  const facts = [
    { value: team.length, label: "Team members" },
    { value: services.length, label: "Services in one place" },
    { value: projects.length, label: "Brands launched" },
    { value: "1", label: "Team, one brand" },
  ];

  return (
    <>
      {/* Hero: who we are + what "wisp" means */}
      <section className="page-hero about-hero">
        <div className="container about-hero-grid">
          <div className="about-hero-copy">
            <p className="eyebrow reveal">About us</p>
            <h1 className="page-title reveal">
              A new studio with a <span className="gold">big passion.</span>
            </h1>
            <p className="page-lead reveal">
              Wisp Digital is a small, founder-led team of a developer, a designer and marketers — building websites, software and campaigns for businesses that want to look great and grow online.
            </p>
            <div className="about-hero-actions reveal">
              <Link to="/contact" className="btn btn-navy">
                Work with us <Icon name="arrow" size={16} />
              </Link>
              <a href="#team" className="btn btn-outline">Meet the team</a>
            </div>
          </div>

          <figure className="about-word reveal" aria-label="What wisp means">
            <svg className="about-word-wisp" viewBox="0 0 300 120" aria-hidden="true">
              <path d="M5 80 C 60 25, 110 120, 160 65 S 250 15, 295 50" />
              <path d="M15 100 C 75 55, 120 135, 175 85 S 255 45, 290 75" />
              <path d="M30 60 C 85 10, 135 95, 180 45 S 245 5, 280 25" />
            </svg>
            <p className="about-word-term">wisp</p>
            <p className="about-word-phon">/wɪsp/ · noun</p>
            <p className="about-word-def">A thin, high cloud that drifts above everything else.</p>
            <p className="about-word-note">
              That's how we want our work to feel — <em>light, refined and always a level higher.</em>
            </p>
          </figure>
        </div>
      </section>

      {/* Quick facts */}
      <section className="about-facts-wrap">
        <div className="container">
          <ul className="about-facts">
            {facts.map((fact) => (
              <li key={fact.label} className="reveal">
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container story">
          <div className="story-label reveal">
            <p className="eyebrow">Our story</p>
            <h2>
              Built on what <span className="gold">we love.</span>
            </h2>
          </div>
          <div className="story-text reveal">
            {about.story.map((paragraph) => (
              <p key={paragraph.slice(0, 20)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Why a new studio */}
      <section className="section section-cream">
        <div className="container">
          <SectionHead eyebrow="Why work with us" title="New studio," highlight="full attention." center>
            <p className="section-lead">Being new is our advantage — every client gets our best work and our full focus.</p>
          </SectionHead>
          <div className="about-reasons">
            {reasons.map((reason) => (
              <article className="about-reason reveal" key={reason.title}>
                <span className="about-reason-icon"><Icon name={reason.icon} size={22} /></span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section">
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

      {/* Values */}
      <section className="section section-cream">
        <div className="container">
          <SectionHead eyebrow="Our values" title="What we" highlight="stand for." />
          <div className="values-grid">
            {values.map((value, index) => (
              <article className="value-card about-value reveal" key={value.title}>
                <span className="about-value-icon"><Icon name={valueIcons[index % valueIcons.length]} size={20} /></span>
                <span className="value-num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section" id="team">
        <div className="container">
          <SectionHead eyebrow="Our team" title="The people" highlight="behind Wisp." center>
            <p className="section-lead">Tap a card to read more about each of us.</p>
          </SectionHead>
          <TeamGrid />
        </div>
      </section>

      <CtaBand title="Let's build something" highlight="together." />
    </>
  );
}
