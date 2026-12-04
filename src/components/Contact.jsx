import { useEffect, useState } from "react";
import { company, quoteOptions } from "../data.js";
import Icon from "./Icon.jsx";

// Paste your Formspree endpoint here to receive messages by email,
// e.g. "https://formspree.io/f/abcdwxyz". Leave empty for demo mode.
const FORM_ENDPOINT = "";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SERVICES = quoteOptions.service;

export default function Contact({ quote }) {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [picked, setPicked] = useState([]);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  // When someone uses the "Get a quote" bar, pre-fill the form
  useEffect(() => {
    if (!quote) return;
    setPicked([quote.service]);
    setValues((prev) => ({
      ...prev,
      message: `Project type: ${quote.projectType}\nTimeline: ${quote.timeline}\n\n${prev.message}`.trim() + "\n",
    }));
    setStatus({ type: "", text: "" });
  }, [quote]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const toggleService = (service) => {
    setPicked((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();

    if (!name || !email || !message) {
      setStatus({ type: "error", text: "Please fill in all fields." });
      return;
    }
    if (!EMAIL_PATTERN.test(email)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    const success = () => {
      setStatus({ type: "success", text: `Thank you, ${name}. We'll be in touch soon.` });
      setValues({ name: "", email: "", message: "" });
      setPicked([]);
    };

    if (!FORM_ENDPOINT) {
      success();
      return;
    }

    try {
      setSending(true);
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message, services: picked.join(", ") }),
      });
      if (!response.ok) throw new Error("Request failed");
      success();
    } catch {
      setStatus({ type: "error", text: `Something went wrong. Please email us at ${company.email}.` });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section section-cream">
      <div className="container contact-grid">
        <div className="contact-copy reveal">
          <p className="eyebrow">Let's work together</p>
          <h2>
            Ready to <span className="gold">rise?</span>
          </h2>
          <p className="contact-lead">
            Tell us about your business and what you need. We'll get back to you with ideas
            and a clear quote.
          </p>

          <div className="contact-cards">
            <a href={`mailto:${company.email}`} className="contact-card">
              <span className="quick-icon"><Icon name="chat" size={16} /></span>
              <span>
                <span className="contact-card-label">Email</span>
                <span className="contact-card-value">{company.email}</span>
              </span>
            </a>
            <div className="contact-card">
              <span className="quick-icon"><Icon name="support" size={16} /></span>
              <span>
                <span className="contact-card-label">Phone</span>
                <span className="contact-card-value">{company.phone}</span>
              </span>
            </div>
          </div>
        </div>

        <form className="contact-form reveal" onSubmit={handleSubmit} noValidate>
          <fieldset className="chips">
            <legend>I'm interested in</legend>
            <div className="chip-row">
              {SERVICES.map((service) => (
                <button
                  type="button"
                  key={service}
                  className={`chip ${picked.includes(service) ? "is-active" : ""}`}
                  aria-pressed={picked.includes(service)}
                  onClick={() => toggleService(service)}
                >
                  {service}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="field-row">
            <label className="field">
              <span>Name</span>
              <input type="text" name="name" autoComplete="name" placeholder="Your full name" value={values.name} onChange={handleChange} required />
            </label>
            <label className="field">
              <span>Email</span>
              <input type="email" name="email" autoComplete="email" placeholder="you@company.com" value={values.email} onChange={handleChange} required />
            </label>
          </div>

          <label className="field">
            <span>Project details</span>
            <textarea name="message" rows={5} placeholder="Tell us about your business and goals" value={values.message} onChange={handleChange} required />
          </label>

          <button type="submit" className="btn btn-navy btn-block" disabled={sending}>
            {sending ? "Sending…" : "Send message"} <Icon name="arrow" size={16} />
          </button>
          <p className={`form-status ${status.type}`} role="status" aria-live="polite">
            {status.text}
          </p>
        </form>
      </div>
    </section>
  );
}
