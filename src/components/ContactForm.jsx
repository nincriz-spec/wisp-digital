import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { company, quoteOptions } from "../data.js";
import Icon from "./Icon.jsx";

// Paste your Formspree endpoint here to receive messages by email,
// e.g. "https://formspree.io/f/abcdwxyz". Leave empty for demo mode.
const FORM_ENDPOINT = "https://formspree.io/f/myejweaa";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SERVICES = quoteOptions.service;

export default function ContactForm({ quote }) {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [picked, setPicked] = useState([]);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  // Pre-fill the form when someone arrives from the "Get a quote" bar
  useEffect(() => {
    if (!quote) return;
    if (quote.service) setPicked([quote.service]);
    const lines = [
      quote.package && `Package: ${quote.package}`,
      quote.projectType && `Project type: ${quote.projectType}`,
      quote.timeline && `Timeline: ${quote.timeline}`,
    ].filter(Boolean);
    setValues((prev) => ({ ...prev, message: `${lines.join("\n")}\n\n` }));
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
        <textarea name="message" rows={6} placeholder="Tell us about your business and goals" value={values.message} onChange={handleChange} required />
      </label>

      <button type="submit" className="btn btn-navy btn-block" disabled={sending}>
        {sending ? "Sending…" : "Send message"} <Icon name="arrow" size={16} />
      </button>
      <p className="form-note">
        By sending this form you agree to our <Link to="/privacy">privacy policy</Link>.
      </p>
      <p className={`form-status ${status.type}`} role="status" aria-live="polite">
        {status.text}
      </p>
    </form>
  );
}
