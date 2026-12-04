import { useState } from "react";
import { useLocation } from "react-router-dom";
import { company, faqs } from "../data.js";
import ContactForm from "../components/ContactForm.jsx";
import Icon from "../components/Icon.jsx";
import { PageHero, SectionHead } from "../components/Sections.jsx";

function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq">
      {faqs.map((item, index) => {
        const isOpen = open === index;
        return (
          <div className={`faq-item reveal ${isOpen ? "is-open" : ""}`} key={item.q}>
            <button
              type="button"
              className="faq-question"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              {item.q}
              <span className="faq-toggle" aria-hidden="true"><Icon name="plus" size={18} /></span>
            </button>
            {isOpen && <p className="faq-answer">{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
}

export default function Contact() {
  const location = useLocation();
  const quote = location.state?.quote ?? null;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Ready to"
        highlight="rise?"
        text="Tell us about your business and what you need. We'll get back to you with ideas and a clear quote."
      />

      <section className="section section-tight">
        <div className="container contact-grid">
          <div className="contact-copy reveal">
            <h2 className="contact-subtitle">Let's talk about your project.</h2>
            <p className="contact-lead">
              Fill in the form, or reach us directly. Every message is read by our team.
            </p>
            <div className="contact-cards">
              <a href={`mailto:${company.email}`} className="contact-card">
                <span className="quick-icon"><Icon name="mail" size={16} /></span>
                <span>
                  <span className="contact-card-label">Email</span>
                  <span className="contact-card-value">{company.email}</span>
                </span>
              </a>
              <div className="contact-card">
                <span className="quick-icon"><Icon name="phone" size={16} /></span>
                <span>
                  <span className="contact-card-label">Phone</span>
                  <span className="contact-card-value">{company.phone}</span>
                </span>
              </div>
              {company.whatsapp && (
                <a href={`https://wa.me/${company.whatsapp}`} className="contact-card" target="_blank" rel="noopener noreferrer">
                  <span className="quick-icon"><Icon name="chat" size={16} /></span>
                  <span>
                    <span className="contact-card-label">WhatsApp</span>
                    <span className="contact-card-value">Chat with us</span>
                  </span>
                </a>
              )}
            </div>
          </div>

          <ContactForm quote={quote} />
        </div>
      </section>

      <section className="section section-cream">
        <div className="container faq-wrap">
          <SectionHead eyebrow="FAQ" title="Questions," highlight="answered." center />
          <Faq />
        </div>
      </section>
    </>
  );
}
