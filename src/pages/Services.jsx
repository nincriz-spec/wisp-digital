import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { services } from "../data.js";
import Icon from "../components/Icon.jsx";
import { CtaBand, PageHero, ProcessSteps, SectionHead } from "../components/Sections.jsx";

export default function Services() {
  const { hash } = useLocation();
  const fromHash = services.find((service) => `#${service.id}` === hash);
  const [activeId, setActiveId] = useState(fromHash ? fromHash.id : services[0].id);

  // Opening /services#ads (e.g. from the home page) selects that service
  useEffect(() => {
    if (fromHash) setActiveId(fromHash.id);
  }, [hash]); // eslint-disable-line react-hooks/exhaustive-deps

  const service = services.find((item) => item.id === activeId) || services[0];
  const index = services.indexOf(service);

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything your brand needs,"
        highlight="in one team."
        text="Websites, software systems, ads, marketing and content — designed, built and grown by one team, so everything feels like one brand."
      />

      {/* Service tabs, right under the heading */}
      <section className="section section-tight svc-section" id="services-list">
        <div className="container">
          <nav className="service-tabs svc-tabs" role="tablist" aria-label="Our services">
            {services.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === activeId}
                className={`service-tab ${item.id === activeId ? "is-active" : ""}`}
                onClick={() => setActiveId(item.id)}
              >
                <Icon name={item.icon} size={16} /> {item.title}
              </button>
            ))}
          </nav>

          {/* The offer of the selected service */}
          <article className="service-detail svc-panel" key={service.id} role="tabpanel">
            <div className="service-detail-copy">
              <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
              <h2>{service.title}</h2>
              <p className="service-intro">{service.intro}</p>
              <div className="svc-actions">
                <Link to={`/services/${service.id}`} className="btn btn-navy">
                  {service.subscription ? "See subscription plans" : "See packages offered"} <Icon name="arrow" size={16} />
                </Link>
                <Link to="/contact" state={{ quote: { service: service.quoteName || service.title } }} className="btn btn-outline">
                  Ask for a quote
                </Link>
              </div>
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
