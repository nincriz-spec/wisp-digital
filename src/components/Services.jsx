import { services } from "../data.js";

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow eyebrow-line">What we do</p>
          <h2>
            Everything your brand needs <em>to rise</em> online.
          </h2>
        </div>

        <ul className="service-list">
          {services.map((service, index) => (
            <li className="service-row reveal" key={service.title}>
              <span className="service-num">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="service-title">{service.title}</h3>
              <div className="service-body">
                <p>{service.text}</p>
                <div className="tags">
                  {service.tags.map((tag) => (
                    <span className="tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
              <span className="service-arrow" aria-hidden="true">→</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
