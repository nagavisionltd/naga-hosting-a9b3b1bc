import { useEffect, useRef, useState } from "react";

/** Scroll-triggered reveal. Adds `is-visible` once the element enters the viewport. */
export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    // Failsafe: never leave content invisible. If the observer hasn't fired
    // within 1.5s (hidden window, throttling, observer glitches), reveal anyway.
    const failsafe = window.setTimeout(() => setVisible(true), 1500);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => {
      window.clearTimeout(failsafe);
      io.disconnect();
    };
  }, [threshold]);

  return { ref, visible };
}
