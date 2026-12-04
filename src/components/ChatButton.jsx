import { company } from "../data.js";
import Icon from "./Icon.jsx";

// Floating "Chat with us" button (bottom-right).
// Opens WhatsApp if a number is set in data.js, otherwise scrolls to the contact form.
export default function ChatButton() {
  const href = company.whatsapp ? `https://wa.me/${company.whatsapp}` : "#contact";

  return (
    <a
      href={href}
      className="chat-button"
      target={company.whatsapp ? "_blank" : undefined}
      rel={company.whatsapp ? "noopener noreferrer" : undefined}
    >
      <span className="chat-icon"><Icon name="chat" size={18} /></span>
      Chat with us
    </a>
  );
}
