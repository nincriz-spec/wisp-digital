import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

// Package cards for one service. "Get a quote" opens the Contact page
// with the chosen service and package already filled in.
export default function Packages({ service }) {
  const { packages, extras = [] } = service;
  const word = service.planWord || "package";
  const cta = service.ctaLabel || "Get a quote";

  return (
    <div className="packages">
      {packages.map((pkg) => (
        <article key={pkg.id} className={`package reveal ${pkg.featured ? "is-featured" : ""}`}>
          {pkg.featured && <span className="package-badge">Most popular</span>}
          <p className="package-name">{pkg.name}</p>
          <h3 className="package-tagline">{pkg.tagline}</h3>
          <p className="package-best">{pkg.bestFor}</p>

          <p className="package-pages">
            <Icon name="layers" size={16} /> {pkg.scope}
          </p>

          <p className="includes-title">What's included</p>
          <ul className="includes">
            {pkg.includes.map((item) => (
              <li key={item}>
                <span className="check" aria-hidden="true"><Icon name="check" size={14} /></span>
                {item}
              </li>
            ))}
          </ul>

          {extras.length > 0 && (
            <div className="package-extras">
              <p className="example-title">{service.subscription ? "Billing" : "Ongoing costs"}</p>
              {extras.map((extra) => (
                <p className="extra-row" key={extra.label}>
                  <span>{extra.label}</span>
                  <span className="extra-period">{extra.period}</span>
                </p>
              ))}
            </div>
          )}

          <Link
            to="/contact"
            state={{ quote: { service: service.quoteName, package: `${service.packageTitle || service.title} — ${pkg.name} ${word}` } }}
            className={`btn btn-block ${pkg.featured ? "btn-gold" : "btn-navy"}`}
          >
            {cta} <Icon name="arrow" size={16} />
          </Link>
        </article>
      ))}
    </div>
  );
}
