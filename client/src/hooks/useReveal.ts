import { useEffect } from "react";

/**
 * Observes every element with a `data-reveal` attribute and adds the
 * `in-view` class the first time it enters the viewport. Combined with the
 * `.reveal` CSS class this powers the fade/slide-up entrance animation used
 * across the site. Respects prefers-reduced-motion by revealing everything
 * immediately.
 */
export function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    if (reduce) {
      els.forEach(el => el.classList.add("in-view"));
      return;
    }

    // threshold: 0 so tall blocks (bigger than the viewport, e.g. the About
    // copy or Contact form) don't have to show 12%+ of their total area to
    // trigger — a single pixel entering the viewport is enough to reveal them.
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -5% 0px" }
    );

    els.forEach(el => io.observe(el));

    // Safety net: if something is already sitting in the viewport when this
    // mounts (e.g. a saved scroll position or a mid-page anchor link) but the
    // observer's callback doesn't run before first paint, reveal it anyway
    // shortly after mount instead of leaving it invisible.
    const fallback = window.setTimeout(() => {
      els.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add("in-view");
        }
      });
    }, 400);

    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);
}
