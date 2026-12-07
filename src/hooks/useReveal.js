import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Fades elements with the class "reveal" into view as you scroll.
// Visibility is stored in a data attribute (data-visible) so React
// re-renders (like opening an FAQ) can never hide an element again.
export default function useReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const show = (el) => el.setAttribute("data-visible", "");

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach(show);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const watch = () =>
      document.querySelectorAll(".reveal:not([data-visible])").forEach((el) => observer.observe(el));
    watch();

    // Also catch elements that appear later (tabs, popups, new sections)
    const mutations = new MutationObserver(watch);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [pathname]);
}
