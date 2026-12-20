import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import { StarterPackages } from "./Packages.jsx";
import { TeamGrid } from "../components/Sections.jsx";
import { Ecosystem, Marquee, ServiceGrid, StudioCta, StudioHead, WorkStack } from "../components/Studio.jsx";
import { ScrubText } from "../components/Wow.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />

      <section className="st-sec st-sec-tight">
        <div className="container">
          <ScrubText text="We're a small studio with big standards. Every website, ad and reel we make is built to *look premium* and *bring in real customers* for your business." />
        </div>
      </section>

      <section className="st-sec">
        <div className="container">
          <StudioHead chip="Our services" title="Solutions that" gold="elevate." />
          <ServiceGrid />
        </div>
      </section>

      <section className="st-sec st-eco">
        <span className="st-beam" aria-hidden="true"></span>
        <div className="container">
          <StudioHead chip="How we work" title="Where strategy, design & technology" gold="connect." />
          <Ecosystem />
        </div>
      </section>

      <section className="st-sec st-work">
        <div className="container">
          <StudioHead chip="Our work" title="Every project, crafted to" gold="rise." />
          <WorkStack />
          <div className="st-center reveal">
            <Link to="/work" className="st-ghost">See all our work</Link>
          </div>
        </div>
      </section>

      <StarterPackages showIntro={false} />

      <section className="st-sec" id="team">
        <div className="container">
          <StudioHead chip="Meet the team" title="The people behind" gold="Wisp." text="A small, founder-led team. Tap a card to meet us." />
          <TeamGrid founders />
        </div>
      </section>

      <StudioCta />
    </>
  );
}
