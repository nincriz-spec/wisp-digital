import { services } from "../data.js";
import Icon from "./Icon.jsx";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">What we do</p>
          <h2>
            Everything your brand needs, <span className="gold">in one team.</span>
          </h2>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card reveal" key={service.title}>
              <span className="service-icon"><Icon name={service.icon} size={22} /></span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href="#contact" className="text-link">
                Get started <Icon name="arrow" size={14} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
