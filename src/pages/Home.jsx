import { Link } from "react-router-dom";
import { projects } from "../data.js";
import Hero from "../components/Hero.jsx";
import { StarterPackages } from "./Packages.jsx";
import Icon from "../components/Icon.jsx";
import { ProjectLogos } from "../components/Projects.jsx";
import { CtaBand, SectionHead, ServiceCards, TeamGrid } from "../components/Sections.jsx";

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
              <SectionHead eyebrow="Our work" title="Brands we've" highlight="helped rise." />
              <Link to="/work" className="text-link section-head-link reveal">
                See all work <Icon name="arrow" size={14} />
              </Link>
            </div>
            <ProjectLogos />
          </div>
        </section>
      )}

      <StarterPackages showIntro={false} />

      <section className="section section-cream" id="team">
        <div className="container">
          <SectionHead eyebrow="Meet the team" title="The people" highlight="behind Wisp." center>
            <p className="section-lead">A small, founder-led team. Tap a card to meet us.</p>
          </SectionHead>
          <TeamGrid />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
