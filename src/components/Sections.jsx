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

export function TeamGrid() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <div className="team">
        {team.map((member) => (
          <button
            type="button"
            className="member reveal"
            key={member.name}
            onClick={() => setSelected(member)}
            aria-haspopup="dialog"
          >
            <Avatar member={member} />
            <h3>{member.name}</h3>
            <p>{member.role}</p>
            <span className="member-view">
              View profile <Icon name="arrow" size={12} />
            </span>
          </button>
        ))}
      </div>
      <ProfileDialog member={selected} onClose={() => setSelected(null)} />
    </>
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
