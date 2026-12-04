import { useState } from "react";
import useReveal from "./hooks/useReveal.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Process from "./components/Process.jsx";
import Team from "./components/Team.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ChatButton from "./components/ChatButton.jsx";

export default function App() {
  useReveal();
  // Filled in by the "Get a quote" bar in the hero, then used by the contact form
  const [quote, setQuote] = useState(null);

  return (
    <>
      <Header />
      <main>
        <Hero onQuote={setQuote} />
        <Services />
        <Process />
        <Team />
        <Contact quote={quote} />
      </main>
      <Footer />
      <ChatButton />
    </>
  );
}
