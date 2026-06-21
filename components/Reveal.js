"use client";

import { useEffect, useRef } from "react";

/**
 * Wraps children and adds the `.reveal` fade-up-on-scroll treatment.
 * Usage: <Reveal><div>...</div></Reveal>  or  <Reveal delay={2}>...</Reveal>
 */
export default function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const delayClass = delay > 0 ? `reveal-delay-${Math.min(delay, 4)}` : "";
  const Tag = as;

  return (
    <Tag ref={ref} className={`reveal ${delayClass} ${className}`}>
      {children}
    </Tag>
  );
}