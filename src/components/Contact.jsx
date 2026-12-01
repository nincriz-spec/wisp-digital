import { useState } from "react";
import { company } from "../data.js";

// Paste your Formspree endpoint here to receive messages by email,
// e.g. "https://formspree.io/f/abcdwxyz". Leave empty for demo mode.
const FORM_ENDPOINT = "";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SERVICES = ["Website", "Ads & Visuals", "Marketing", "Content & Vlogs"];

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [picked, setPicked] = useState([]);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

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
    <section id="contact" className="section section-dark contact-section">
      <svg className="contact-wisp" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-20 220 C 300 120, 620 140, 900 200 S 1260 260, 1460 150" />
      </svg>

      <div className="container">
        <div className="contact-head reveal">
          <p className="eyebrow eyebrow-center">Let's work together</p>
          <h2 className="contact-title">
            Ready to <em>rise?</em>
          </h2>
          <p className="contact-lead">
            Tell us about your business and what you need. We'll come back with ideas and a clear quote.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info reveal">
            <div>
              <p className="info-label">Email</p>
              <a href={`mailto:${company.email}`} className="info-value">{company.email}</a>
            </div>
            <div>
              <p className="info-label">Phone</p>
              <p className="info-value">{company.phone}</p>
            </div>
            <div>
              <p className="info-label">Studio hours</p>
              <p className="info-value">[Your hours]</p>
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit} noValidate>
            <fieldset className="chips">
              <legend className="field-label">I'm interested in</legend>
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
                <span className="field-label">Your name</span>
                <input type="text" name="name" autoComplete="name" value={values.name} onChange={handleChange} required />
              </label>
              <label className="field">
                <span className="field-label">Email address</span>
                <input type="email" name="email" autoComplete="email" value={values.email} onChange={handleChange} required />
              </label>
            </div>

            <label className="field">
              <span className="field-label">Tell us about your project</span>
              <textarea name="message" rows={4} value={values.message} onChange={handleChange} required />
            </label>

            <div className="form-footer">
              <button type="submit" className="btn btn-gold" disabled={sending}>
                {sending ? "Sending…" : "Send message"}
              </button>
              <p className={`form-status ${status.type}`} role="status" aria-live="polite">
                {status.text}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
