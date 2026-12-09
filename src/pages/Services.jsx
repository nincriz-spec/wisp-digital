import { Link } from "react-router-dom";
import { services } from "../data.js";
import Icon from "../components/Icon.jsx";
import { CtaBand, PageHero, ProcessSteps, SectionHead } from "../components/Sections.jsx";
import { StarterPackages } from "./Packages.jsx";

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything your brand needs,"
        highlight="in one team."
        text="Websites, software systems, ads, marketing and content — designed, built and grown by one team, so everything feels like one brand."
      />

      <StarterPackages />

      {/* Jump links */}
      <div className="container">
        <nav className="service-tabs reveal" aria-label="Services on this page">
          {services.map((service) => (
            <Link key={service.id} to={`/services#${service.id}`} className="service-tab">
              <Icon name={service.icon} size={16} /> {service.title}
            </Link>
          ))}
        </nav>
      </div>

      <section className="section section-tight">
        <div className="container service-details">
          {services.map((service, index) => (
            <article
              id={service.id}
              key={service.id}
              className={`service-detail reveal ${index % 2 === 1 ? "is-reversed" : ""}`}
            >
              <div className="service-detail-copy">
                <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
                <h2>{service.title}</h2>
                <p className="service-intro">{service.intro}</p>
                <Link to={`/services/${service.id}`} className="btn btn-navy">
                  {service.subscription ? "See subscription plans" : "See packages offered"} <Icon name="arrow" size={16} />
                </Link>
              </div>

              <div className="service-detail-card">
                <span className="service-icon service-icon-lg"><Icon name={service.icon} size={28} /></span>
                <p className="includes-title">What's included</p>
                <ul className="includes">
                  {service.includes.map((item) => (
                    <li key={item}>
                      <span className="check" aria-hidden="true"><Icon name="check" size={14} /></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Simple, clear and" highlight="done with care." center />
          <ProcessSteps />
        </div>
      </section>

      <CtaBand title="Not sure what you" highlight="need?" text="Tell us about your business and goals. We'll recommend the right mix of services for you." />
    </>
  );
}
