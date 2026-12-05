import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { company, services } from "../data.js";
import Icon from "../components/Icon.jsx";
import Packages from "../components/Packages.jsx";
import { CtaBand, PageHero } from "../components/Sections.jsx";
import NotFound from "./NotFound.jsx";

// One page per service, e.g. /services/websites, with that service's packages.
export default function ServicePackages() {
  const { serviceId } = useParams();
  const service = services.find((s) => s.id === serviceId);

  useEffect(() => {
    if (service) {
      const label = service.subscription ? "Plans" : "Packages";
      document.title = `${service.packageTitle || service.title} ${label} — ${company.name}`;
    }
  }, [service]);

  if (!service) return <NotFound />;

  const others = services.filter((s) => s.id !== service.id);
  const name = service.packageTitle || service.title;
  const plural = service.subscription ? "plans" : "packages";
  const billing = service.extras?.length
    ? service.extras.map((e) => `${e.label.toLowerCase()} (${e.period})`).join(" and ")
    : null;

  return (
    <>
      <PageHero
        eyebrow={service.subscription ? `${name} subscriptions` : `${name} packages`}
        title={name}
        highlight={`${plural}.`}
        text={service.intro}
      />

      <div className="container">
        <Link to="/services" className="back-link reveal">
          <span className="back-arrow" aria-hidden="true"><Icon name="arrow" size={14} /></span>
          All services
        </Link>
      </div>

      {service.subscription && (
        <section className="section section-tight">
          <div className="container">
            <div className="how-grid">
              {service.howItWorks.map((item) => (
                <div className="how-card reveal" key={item.title}>
                  <span className="service-icon"><Icon name={item.icon} size={20} /></span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section-tight">
        <div className="container">
          <Packages service={service} />

          <div className="packages-footer reveal">
            <p className="packages-note">
              {service.note ? <>{service.note} </> : billing && <>Ongoing costs for these packages: {billing}. </>}
              Not sure which {service.subscription ? "plan" : "package"} fits? We'll help you choose.
            </p>
            <Link
              to="/contact"
              state={{ quote: { service: service.quoteName } }}
              className="btn btn-navy"
            >
              {service.subscription ? "Request a demo" : "Start your project"} <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <p className="eyebrow reveal">Other services</p>
          <nav className="service-tabs reveal" aria-label="Other services">
            {others.map((s) => (
              <Link key={s.id} to={`/services/${s.id}`} className="service-tab">
                <Icon name={s.icon} size={16} /> {s.packageTitle || s.title} {s.subscription ? "plans" : "packages"}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
