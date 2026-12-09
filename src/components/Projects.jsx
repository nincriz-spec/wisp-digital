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
        {project.logo && !project.image ? (
          <a
            className="featured-logo"
            href={project.link || undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} (opens the website in a new tab)`}
          >
            <img src={project.logo} alt={`${project.title} logo`} />
          </a>
        ) : (
          <ProjectPreview project={project} large />
        )}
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

// Work page: every project, alternating sides. Pass "limit" to show fewer.
export default function ProjectShowcase({ limit }) {
  const list = limit ? projects.slice(0, limit) : projects;
  if (list.length === 0) return null;
  return (
    <div className="work-grid">
      {list.map((project) => (
        <article className="work-item reveal" key={project.title}>
          <a
            className="work-logo"
            href={project.link || undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} (opens the website in a new tab)`}
          >
            {project.logo ? (
              <img src={project.logo} alt={`${project.title} logo`} />
            ) : (
              <span className="logo-wordmark">{project.title}</span>
            )}
          </a>
          <span className="project-category">{project.category}</span>
          <h3>{project.title}</h3>
          <p>{project.text}</p>
          {project.highlights && (
            <ul className="spotlight-tags">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {project.link && (
            <a href={project.link} className="text-link" target="_blank" rel="noopener noreferrer">
              Visit website <Icon name="arrow" size={14} />
            </a>
          )}
        </article>
      ))}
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

// Home page: featured projects (logo, description, highlights, link)
function Spotlight({ project, index, featuredLabel = true }) {
  return (
    <article className={`spotlight reveal ${index % 2 ? "is-reversed" : ""}`}>
      <a
        className="spotlight-logo"
        href={project.link || undefined}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} (opens the website in a new tab)`}
      >
        {project.logo ? (
          <img src={project.logo} alt={`${project.title} logo`} />
        ) : (
          <span className="logo-wordmark">{project.title}</span>
        )}
      </a>
      <div className="spotlight-copy">
        <span className="project-category">{featuredLabel ? `Featured project · ${project.category}` : project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.text}</p>
        {project.highlights && (
          <ul className="spotlight-tags">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {project.link && (
          <a href={project.link} className="btn btn-navy spotlight-btn" target="_blank" rel="noopener noreferrer">
            Visit website <Icon name="arrow" size={16} />
          </a>
        )}
      </div>
    </article>
  );
}

export function ProjectSpotlight() {
  if (projects.length === 0) return null;
  return (
    <div className="spotlights">
      {projects.map((project, index) => (
        <Spotlight project={project} index={index} key={project.title} />
      ))}
    </div>
  );
}

// Home page: compact row of project logos (details live on the Work page)
export function ProjectLogos() {
  if (projects.length === 0) return null;
  return (
    <div className="project-logos">
      {projects.map((project) => (
        <a
          key={project.title}
          className="project-logo reveal"
          href={project.link || undefined}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} (opens the website in a new tab)`}
        >
          <span className="project-logo-mark">
            {project.logo ? (
              <img src={project.logo} alt={`${project.title} logo`} />
            ) : (
              <span className="logo-wordmark">{project.title}</span>
            )}
          </span>
          <span className="project-logo-meta">
            {project.category} <Icon name="arrow" size={13} />
          </span>
        </a>
      ))}
    </div>
  );
}
