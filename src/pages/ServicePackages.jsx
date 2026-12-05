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
    if (service) document.title = `${service.packageTitle || service.title} Packages — ${company.name}`;
  }, [service]);

  if (!service) return <NotFound />;

  const others = services.filter((s) => s.id !== service.id);
  const name = service.packageTitle || service.title;
  const billing = service.extras?.length
    ? service.extras.map((e) => `${e.label.toLowerCase()} (${e.period})`).join(" and ")
    : null;

  return (
    <>
      <PageHero
        eyebrow={`${name} packages`}
        title={name}
        highlight="packages."
        text={service.intro}
      />

      <div className="container">
        <Link to="/services" className="back-link reveal">
          <span className="back-arrow" aria-hidden="true"><Icon name="arrow" size={14} /></span>
          All services
        </Link>
      </div>

      <section className="section section-tight">
        <div className="container">
          <Packages service={service} />

          <div className="packages-footer reveal">
            <p className="packages-note">
              {billing && <>Ongoing costs for these packages: {billing}. </>}
              Not sure which package fits? We'll help you choose.
            </p>
            <Link
              to="/contact"
              state={{ quote: { service: service.quoteName } }}
              className="btn btn-navy"
            >
              Start your project <Icon name="arrow" size={16} />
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
                <Icon name={s.icon} size={16} /> {s.packageTitle || s.title} packages
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
