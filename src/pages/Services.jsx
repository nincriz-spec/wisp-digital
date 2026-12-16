import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { services } from "../data.js";
import Icon from "../components/Icon.jsx";
import { ProcessSteps } from "../components/Sections.jsx";
import { Ecosystem, Ghost, Pill, ServiceArt, Statement, StudioCta, StudioHead } from "../components/Studio.jsx";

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
      <Statement
        chip="Services"
        top="Everything"
        bottom="your brand"
        gold="needs."
        text="Websites, software systems, ads, marketing and content, designed, built and grown by one team, so everything feels like one brand."
      >
        <Pill large />
        <Ghost href="#services-list">Explore services</Ghost>
      </Statement>

      {/* Service tabs */}
      <section className="st-sec st-sec-tight" id="services-list">
        <div className="container">
          <nav className="st-tabs" role="tablist" aria-label="Our services">
            {services.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === activeId}
                className={`st-tab ${item.id === activeId ? "is-active" : ""}`}
                onClick={() => setActiveId(item.id)}
              >
                <small>{String(i + 1).padStart(2, "0")}</small> {item.title}
              </button>
            ))}
          </nav>

          {/* The selected service */}
          <article className="st-panel" key={service.id} role="tabpanel">
            <div className="st-panel-copy">
              <span className="st-yr">{String(index + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</span>
              <h2>{service.title}</h2>
              <p>{service.intro}</p>
              <div className="st-actions">
                <Link to={`/services/${service.id}`} className="st-pill">
                  <span>{service.subscription ? "See subscription plans" : "See packages offered"}</span>
                  <i><Icon name="arrow" size={15} /></i>
                </Link>
                <Link to="/contact" state={{ quote: { service: service.quoteName || service.title } }} className="st-ghost">
                  Ask for a quote
                </Link>
              </div>
            </div>

            <div className="st-panel-card">
              <span className="st-panel-art"><ServiceArt id={service.id} /></span>
              <p className="st-label">What's included</p>
              <ul className="st-list">
                {service.includes.map((item) => (
                  <li key={item}><i><Icon name="check" size={12} /></i>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="st-sec st-eco">
        <span className="st-beam" aria-hidden="true"></span>
        <div className="container">
          <StudioHead chip="One team" title="Where strategy, design & technology" gold="connect." />
          <Ecosystem />
        </div>
      </section>

      <section className="st-sec">
        <div className="container">
          <StudioHead chip="How we work" title="Simple, clear and" gold="done with care." />
          <ProcessSteps />
        </div>
      </section>

      <StudioCta title="Not sure what you" gold="need?" text="Tell us about your business and goals. We'll recommend the right mix of services for you." />
    </>
  );
}
