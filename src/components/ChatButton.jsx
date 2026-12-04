import { Link } from "react-router-dom";
import { company } from "../data.js";
import Icon from "./Icon.jsx";

// Floating "Chat with us" button (bottom-right).
// Opens WhatsApp if a number is set in data.js, otherwise opens the Contact page.
export default function ChatButton() {
  const content = (
    <>
      <span className="chat-icon"><Icon name="chat" size={18} /></span>
      <span className="chat-label">Chat with us</span>
    </>
  );

  if (company.whatsapp) {
    return (
      <a href={`https://wa.me/${company.whatsapp}`} className="chat-button" target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return (
    <Link to="/contact" className="chat-button">
      {content}
    </Link>
  );
}
