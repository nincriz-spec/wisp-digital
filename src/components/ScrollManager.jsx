import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { company, pageTitles } from "../data.js";

// On every page change: scroll to the top (or to a #section if the link has one)
// and update the browser tab title.
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const title = pageTitles[pathname];
    document.title = title ? `${title} — ${company.name}` : `${company.name} — ${company.tagline}`;

    if (hash) {
      // Wait a moment so the new page has rendered before scrolling
      const timer = setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}
