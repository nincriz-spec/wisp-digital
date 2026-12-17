import { Route, Routes } from "react-router-dom";
import useReveal from "./hooks/useReveal.js";
import ScrollManager from "./components/ScrollManager.jsx";
import WowEffects from "./components/Wow.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ChatButton from "./components/ChatButton.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import ServicePackages from "./pages/ServicePackages.jsx";
import About from "./pages/About.jsx";
import Work from "./pages/Work.jsx";
import Contact from "./pages/Contact.jsx";
import Packages from "./pages/Packages.jsx";
import Privacy from "./pages/Privacy.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  useReveal();

  return (
    <>
      <ScrollManager />
      <WowEffects />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:serviceId" element={<ServicePackages />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ChatButton />
    </>
  );
}
