"use client";

import { useEffect, useState } from "react";

export function ScrollEnhancements() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress =
        scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

      setProgress(Math.min(100, Math.max(0, nextProgress)));
      setShowTop(window.scrollY > 700);

      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("main section[id]")
      );
      const marker = window.scrollY + window.innerHeight * 0.28;
      let activeId = "";

      sections.forEach((section) => {
        if (section.offsetTop <= marker) {
          activeId = section.id;
        }
      });

      document.querySelectorAll<HTMLAnchorElement>(".nav-links a").forEach((link) => {
        link.classList.toggle(
          "nav-link-active",
          link.getAttribute("href") === `#${activeId}`
        );
      });
    };

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" }
    );

    document
      .querySelectorAll(
        ".stats, .about-grid, .skills-card, .services-grid, .project-card, .timeline, .contact"
      )
      .forEach((element) => {
        element.classList.add("reveal");
        revealObserver.observe(element);
      });

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScroll);
      revealObserver.disconnect();
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
      <button
        className={showTop ? "back-to-top back-to-top-visible" : "back-to-top"}
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
    </>
  );
}
