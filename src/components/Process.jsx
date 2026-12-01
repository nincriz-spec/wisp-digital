import { steps } from "../data.js";

export default function Process() {
  return (
    <section id="process" className="section section-dark process">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow eyebrow-line">How we work</p>
          <h2>
            Simple, clear and <em>done with care.</em>
          </h2>
        </div>

        <ol className="steps">
          {steps.map((step, index) => (
            <li className="step reveal" key={step.title} style={{ transitionDelay: `${index * 120}ms` }}>
              <span className="step-num">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
