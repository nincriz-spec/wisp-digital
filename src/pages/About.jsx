import { about, projects, services, team, values } from "../data.js";
import Icon from "../components/Icon.jsx";
import { TeamGrid } from "../components/Sections.jsx";
import { Ghost, Pill, Statement, StudioCta, StudioHead } from "../components/Studio.jsx";
import { ScrubText } from "../components/Wow.jsx";

// Why work with a new studio — honest reasons, no made-up numbers
const reasons = [
  { icon: "team", title: "Founder-led, always", text: "The people who start your project are the people who finish it. No hand-offs, no junior teams." },
  { icon: "chat", title: "A direct line to us", text: "Message us on WhatsApp or email and talk straight to the person doing the work." },
  { icon: "code", title: "Modern from day one", text: "We build with today's tools, so your website and systems are fast, secure and easy to grow." },
  { icon: "growth", title: "Founding client rates", text: "As a new studio, our first clients get special rates — and our full attention." },
];

const valueIcons = ["design", "layers", "growth", "support", "team"];

export default function About() {
  const facts = [
    { value: team.length, label: "Team members" },
    { value: services.length, label: "Services in one place" },
    { value: projects.length, label: "Brands launched" },
    { value: 1, label: "Team, one brand" },
  ];

  return (
    <>
      <Statement
        chip="About us"
        top="Small team."
        bottom="Big"
        gold="passion."
        text="Wisp Digital is a small, founder-led team of a developer, a designer and marketers, building websites, software and campaigns for businesses that want to look great and grow online."
      >
        <Pill large>Work with us</Pill>
        <Ghost href="#team">Meet the team</Ghost>
      </Statement>

      {/* What "wisp" means */}
      <section className="st-sec st-define">
        <div className="container st-define-inner reveal">
          <p className="st-define-word">wisp <small>/wɪsp/ · noun</small></p>
          <ScrubText className="st-define-text" text="A thin, high cloud that drifts *above everything else.*" />
          <p className="st-define-note">That's how we want our work to feel: light, refined and always a level higher.</p>
        </div>
      </section>

      {/* Quick facts */}
      <section className="st-facts-wrap">
        <div className="container">
          <ul className="st-facts">
            {facts.map((fact) => (
              <li key={fact.label} className="reveal">
                <strong>{String(fact.value).padStart(2, "0")}</strong>
                <span>{fact.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Story */}
      <section className="st-sec">
        <div className="container st-story">
          <div className="reveal">
            <StudioHead left chip="Our story" title="Built on what we" gold="love." />
          </div>
          <div className="st-story-text reveal">
            {about.story.map((paragraph) => (
              <p key={paragraph.slice(0, 20)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Why a new studio */}
      <section className="st-sec">
        <div className="container">
          <StudioHead chip="Why work with us" title="New studio," gold="full attention." text="Being new is our advantage: every client gets our best work and our full focus." />
          <div className="st-cards st-cards-4">
            {reasons.map((reason, i) => (
              <article className="st-card reveal" key={reason.title}>
                <span className="st-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="st-card-icon"><Icon name={reason.icon} size={22} /></span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="st-sec">
        <div className="container st-mv">
          <article className="st-mv-card reveal">
            <span className="st-chip-sm">Our mission</span>
            <p>{about.mission}</p>
          </article>
          <article className="st-mv-card is-gold reveal">
            <span className="st-chip-sm">Our vision</span>
            <p>{about.vision}</p>
          </article>
        </div>
      </section>

      {/* Values */}
      <section className="st-sec">
        <div className="container">
          <StudioHead chip="Our values" title="What we" gold="stand for." />
          <div className="st-values">
            {values.map((value, index) => (
              <article className="st-value reveal" key={value.title}>
                <span className="st-num">{String(index + 1).padStart(2, "0")}</span>
                <span className="st-card-icon"><Icon name={valueIcons[index % valueIcons.length]} size={20} /></span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="st-sec" id="team">
        <div className="container">
          <StudioHead chip="Meet the team" title="The people behind" gold="Wisp." text="Our founders, plus our team in Canada. Swipe to meet everyone." />
          <TeamGrid />
        </div>
      </section>

      <StudioCta title="Let's build something" gold="together." />
    </>
  );
}
