import { Link } from "react-router-dom";
import { about, projects } from "../data.js";
import Hero from "../components/Hero.jsx";
import Icon from "../components/Icon.jsx";
import { LogoWall } from "../components/Projects.jsx";
import { CtaBand, ProcessSteps, SectionHead, ServiceCards } from "../components/Sections.jsx";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="What we do" title="Everything your brand needs," highlight="in one team." />
          <ServiceCards />
        </div>
      </section>

      {projects.length > 0 && (
        <section className="section section-cream">
          <div className="container">
            <div className="section-head-row">
              <SectionHead eyebrow="Our work" title="Brands we've" highlight="helped rise.">
                <p className="section-lead">Click a logo to visit the website.</p>
              </SectionHead>
              <Link to="/work" className="text-link section-head-link reveal">
                See project details <Icon name="arrow" size={14} />
              </Link>
            </div>
            <LogoWall />
          </div>
        </section>
      )}

      <section className="section">
        <div className="container intro-split">
          <div className="reveal">
            <p className="eyebrow">Who we are</p>
            <h2>
              A small studio with a <span className="gold">big passion.</span>
            </h2>
          </div>
          <div className="intro-copy reveal">
            <p>{about.story[0]}</p>
            <p>{about.story[2]}</p>
            <Link to="/about" className="text-link">
              Meet the team <Icon name="arrow" size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Simple, clear and" highlight="done with care." center />
          <ProcessSteps />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
