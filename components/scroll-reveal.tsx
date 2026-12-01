"use client";

import { useEffect } from "react";

/**
 * Anime l'apparition des blocs balisés `data-reveal` à leur entrée dans le viewport.
 * Sans JavaScript ou si l'utilisateur préfère réduire les animations, tout reste visible.
 */
export function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;

    const showAll = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((item) => item.classList.add("is-visible"));
    };

    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showAll();
      return;
    }

    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -5% 0px", threshold: 0.05 },
    );

    const observeElement = (el: HTMLElement) => {
      if (!el.classList.contains("is-visible")) {
        observer.observe(el);
      }
    };

    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach(observeElement);

    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            if (node.hasAttribute("data-reveal")) observeElement(node);
            node.querySelectorAll<HTMLElement>("[data-reveal]").forEach(observeElement);
          }
        });
      }
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return null;
}
