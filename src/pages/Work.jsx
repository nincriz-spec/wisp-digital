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
