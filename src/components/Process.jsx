import { steps } from "../data.js";

export default function Process() {
  return (
    <section id="process" className="section section-cream">
      <div className="container">
        <div className="section-head section-head-center reveal">
          <p className="eyebrow">How we work</p>
          <h2>
            Simple, clear and <span className="gold">done with care.</span>
          </h2>
        </div>

        <ol className="steps">
          {steps.map((step, index) => (
            <li className="step reveal" key={step.title}>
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
