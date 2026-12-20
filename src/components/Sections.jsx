// Reusable building blocks shared by several pages.
import { useEffect, useRef, useState } from "react";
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

// Extra detail for each step (icon + what the client gets)
const stepExtras = [
  { icon: "chat", get: "A clear plan and quote" },
  { icon: "design", get: "Designs you approve" },
  { icon: "code", get: "Your project, built and tested" },
  { icon: "growth", get: "Launch, support and growth" },
];

export function ProcessSteps() {
  return (
    <div className="process">
      <ol className="steps">
        {steps.map((step, index) => {
          const extra = stepExtras[index] || stepExtras[0];
          return (
            <li className="step reveal" key={step.title}>
              <div className="step-top">
                <span className="step-icon"><Icon name={extra.icon} size={20} /></span>
                <span className="step-num">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <div className="step-get">
                <span className="step-get-label">You get</span>
                <span className="step-get-text">
                  <Icon name="check" size={14} /> {extra.get}
                </span>
              </div>
            </li>
          );
        })}
      </ol>

    </div>
  );
}

function Avatar({ member, className = "member-avatar" }) {
  return (
    <div className={className}>
      {member.photo ? (
        <img src={member.photo} alt={member.name} />
      ) : (
        <span aria-hidden="true">{member.name.charAt(0)}</span>
      )}
    </div>
  );
}

// Popup with a team member's profile
function ProfileDialog({ member, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (member && dialog && !dialog.open) dialog.showModal();
  }, [member]);

  if (!member) return null;

  // Close when clicking the dark area around the popup
  const handleClick = (event) => {
    if (event.target === ref.current) ref.current.close();
  };

  return (
    <dialog
      ref={ref}
      className="profile-dialog"
      onClose={onClose}
      onClick={handleClick}
      aria-labelledby="profile-name"
    >
      <div className="profile">
        <button type="button" className="profile-close" aria-label="Close profile" onClick={() => ref.current.close()}>
          <Icon name="plus" size={20} />
        </button>
        <Avatar member={member} className="member-avatar profile-avatar" />
        <h3 id="profile-name" className="profile-name">{member.name}</h3>
        <p className="profile-role">{member.role}</p>
        {member.bio && <p className="profile-bio">{member.bio}</p>}
        {member.skills?.length > 0 && (
          <ul className="profile-skills" aria-label="Skills">
            {member.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        )}
        {member.links?.length > 0 && (
          <div className="profile-links">
            {member.links.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="text-link">
                {link.label} <Icon name="arrow" size={14} />
              </a>
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
}

// Team groups shown as swipeable slides. Names are matched to data.js.
const TEAM_GROUPS = [
  { label: "Founders", names: ["Crizel", "Loraine"] },
  { label: "Canada Team", names: ["Rex", "Genievive"] },
];

function groupTeam() {
  const used = new Set();
  const groups = TEAM_GROUPS.map((g) => {
    const members = team.filter((m) => g.names.some((n) => m.name.toLowerCase().startsWith(n.toLowerCase())));
    members.forEach((m) => used.add(m.name));
    return { label: g.label, members };
  }).filter((g) => g.members.length);
  const rest = team.filter((m) => !used.has(m.name));
  if (rest.length) groups.push({ label: "Team", members: rest });
  return groups;
}

function MemberCard({ member, onOpen }) {
  return (
    <button type="button" className="tmc" onClick={() => onOpen(member)} aria-haspopup="dialog">
      {member.photo ? (
        <img className="tmc-photo" src={member.photo} alt={member.name} loading="lazy" />
      ) : (
        <span className="tmc-photo tmc-initial" aria-hidden="true">{member.name.charAt(0)}</span>
      )}
      <span className="tmc-shade" aria-hidden="true" />
      <span className="tmc-info">
        <span className="tmc-role">{member.role}</span>
        <span className="tmc-name">{member.name}</span>
      </span>
      <span className="tmc-go" aria-hidden="true"><Icon name="arrow" size={16} /></span>
    </button>
  );
}

// About page: Founders first, swipe (or tap the tabs/arrows) for the Canada Team.
// Home page: <TeamGrid founders /> shows only the founders + a link to About.
export function TeamGrid({ founders = false }) {
  const [selected, setSelected] = useState(null);
  const [idx, setIdx] = useState(0);
  const trackRef = useRef(null);
  const groups = groupTeam();

  const go = (i) => {
    const el = trackRef.current;
    const n = Math.max(0, Math.min(groups.length - 1, i));
    setIdx(n);
    if (el) el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };
  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const n = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
    if (n !== idx) setIdx(n);
  };

  if (founders) {
    const first = groups[0];
    return (
      <>
        <div className="team tm-team reveal">
          {first.members.map((m) => <MemberCard member={m} onOpen={setSelected} key={m.name} />)}
        </div>
        <div className="tm-more reveal">
          <Link to="/about#team" className="st-ghost">
            Meet the whole team <Icon name="arrow" size={14} />
          </Link>
        </div>
        <ProfileDialog member={selected} onClose={() => setSelected(null)} />
      </>
    );
  }

  return (
    <>
      <div className="tm reveal">
        {groups.length > 1 && (
          <div className="tm-tabs" role="tablist" aria-label="Team groups">
            {groups.map((g, i) => (
              <button
                type="button"
                role="tab"
                aria-selected={i === idx}
                className={`tm-tab ${i === idx ? "is-on" : ""}`}
                onClick={() => go(i)}
                key={g.label}
              >
                <small>{String(i + 1).padStart(2, "0")}</small> {g.label}
              </button>
            ))}
          </div>
        )}
        <div className="tm-track" ref={trackRef} onScroll={onScroll}>
          {groups.map((g) => (
            <div className="tm-slide" key={g.label} aria-label={g.label}>
              <div className="team tm-team">
                {g.members.map((m) => <MemberCard member={m} onOpen={setSelected} key={m.name} />)}
              </div>
            </div>
          ))}
        </div>
        {groups.length > 1 && (
          <div className="tm-nav">
            <button type="button" className="tm-arrow" onClick={() => go(idx - 1)} disabled={idx === 0} aria-label="Previous team">
              <Icon name="arrow" size={16} />
            </button>
            <span className="tm-dots">
              {groups.map((g, i) => <i className={i === idx ? "is-on" : ""} key={g.label} />)}
            </span>
            <button type="button" className="tm-arrow" onClick={() => go(idx + 1)} disabled={idx === groups.length - 1} aria-label="Next team">
              <Icon name="arrow" size={16} />
            </button>
          </div>
        )}
        {groups.length > 1 && idx === 0 && <p className="tm-hint">Swipe to meet the {groups[1].label} →</p>}
      </div>
      <ProfileDialog member={selected} onClose={() => setSelected(null)} />
    </>
  );
}

// Small row of team avatars (Home page "Who we are")
export function TeamStrip() {
  return (
    <Link to="/about" className="team-strip">
      <span className="team-strip-avatars">
        {team.map((member) => (
          <Avatar member={member} className="team-strip-avatar" key={member.name} />
        ))}
      </span>
      <span className="team-strip-text">
        <strong>Meet the team</strong>
        <small>{team.map((m) => m.name).join(" · ")}</small>
      </span>
      <Icon name="arrow" size={16} />
    </Link>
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
