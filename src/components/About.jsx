import { values } from "../data.js";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-grid">
          <p className="eyebrow eyebrow-line reveal">The studio</p>
          <p className="statement reveal">
            Like the wisp — the thin cloud that drifts above everything else — our work is
            <em> light, refined </em>
            and always a level higher. We blend clean code, thoughtful design and authentic
            storytelling so every brand we touch can rise.
          </p>
        </div>

        <div className="values">
          {values.map((value, index) => (
            <div className="value reveal" key={value.title} style={{ transitionDelay: `${index * 120}ms` }}>
              <span className="value-num">{String(index + 1).padStart(2, "0")}</span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
