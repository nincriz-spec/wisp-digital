import { company } from "../data.js";
import { PageHero } from "../components/Sections.jsx";

// A simple starter privacy policy. Review it (ideally with a lawyer) and update
// the placeholders in [brackets] before your site goes live.
export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy" highlight="policy." text="Last updated: [Date]" />

      <section className="section section-tight">
        <div className="container prose reveal">
          <p>
            This policy explains how {company.name} ("we", "us") collects and uses your personal
            information when you visit our website or contact us.
          </p>

          <h2>Information we collect</h2>
          <p>
            When you fill in our contact form, we collect your name, email address, the services
            you're interested in and the message you send us. We don't collect any other personal
            information through this website.
          </p>

          <h2>How we use it</h2>
          <p>
            We use your information only to reply to your message, prepare a quote and communicate
            with you about your project. We don't sell or share your information with anyone for
            their marketing.
          </p>

          <h2>Third-party services</h2>
          <p>
            Our contact form may be processed by a form service such as [Formspree], and our
            website uses Google Fonts. These services may process basic technical data, such as
            your IP address, to work properly.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep your messages only for as long as needed to respond to you and manage our work
            together, unless the law requires us to keep them longer.
          </p>

          <h2>Your rights</h2>
          <p>
            You can ask us at any time to see, correct or delete the personal information we hold
            about you. Just email us at <a href={`mailto:${company.email}`}>{company.email}</a>.
          </p>

          <h2>Contact</h2>
          <p>
            If you have any questions about this policy, contact us at{" "}
            <a href={`mailto:${company.email}`}>{company.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
