import { about, values } from "../data.js";
import { CtaBand, PageHero, SectionHead, TeamGrid } from "../components/Sections.jsx";

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Light. Refined."
        highlight="Always a level higher."
        text="We're a boutique digital studio built on a passion for technology and great design."
      />

      <section className="section section-tight">
        <div className="container story">
          <div className="story-label reveal">
            <p className="eyebrow">Our story</p>
          </div>
          <div className="story-text reveal">
            {about.story.map((paragraph) => (
              <p key={paragraph.slice(0, 20)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container mv-grid">
          <article className="mv-card reveal">
            <p className="eyebrow">Our mission</p>
            <p className="mv-text">{about.mission}</p>
          </article>
          <article className="mv-card mv-card-dark reveal">
            <p className="eyebrow">Our vision</p>
            <p className="mv-text">{about.vision}</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Our values" title="What we" highlight="stand for." />
          <div className="values-grid">
            {values.map((value, index) => (
              <article className="value-card reveal" key={value.title}>
                <span className="value-num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <SectionHead eyebrow="Our team" title="The people" highlight="behind Wisp." />
          <TeamGrid />
        </div>
      </section>

      <CtaBand title="Let's build something" highlight="together." />
    </>
  );
}
