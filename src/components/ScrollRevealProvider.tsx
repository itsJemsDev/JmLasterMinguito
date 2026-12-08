"use client";

import { useEffect } from "react";

const REVEAL_SELECTOR = "[data-reveal], .card";

function scrollToVeryTop() {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

export default function ScrollRevealProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Start every refresh at the very top instead of restoring the old scroll position.
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    scrollToVeryTop();
    const raf = window.requestAnimationFrame(scrollToVeryTop);

    // Browsers can restore the old scroll position from the back/forward cache.
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) scrollToVeryTop();
    };
    window.addEventListener("pageshow", onPageShow);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      return () => {
        window.cancelAnimationFrame(raf);
        window.removeEventListener("pageshow", onPageShow);
      };
    }

    const observed = new Set<HTMLElement>();
    const generatedDelays = new Set<HTMLElement>();
    let revealIndex = 0;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        element.classList.add("scroll-visible");
        observed.delete(element);
        observer.unobserve(element);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -10% 0px" });

    const observe = (root: ParentNode) => {
      if (root instanceof Element && root.matches(REVEAL_SELECTOR)) observeElement(root as HTMLElement);
      root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach(observeElement);
    };

    const observeElement = (element: HTMLElement) => {
      if (observed.has(element) || element.classList.contains("scroll-visible")) return;
      observed.add(element);
      element.classList.add("scroll-reveal-ready");
      if (!element.style.transitionDelay && element.matches(".card")) {
        element.style.transitionDelay = `${(revealIndex % 4) * 85}ms`;
        generatedDelays.add(element);
        revealIndex += 1;
      }
      observer.observe(element);
    };

    observe(document);
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (node instanceof Element) observe(node);
      }));
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("pageshow", onPageShow);
      mutations.disconnect();
      observer.disconnect();
      observed.forEach((element) => {
        element.classList.remove("scroll-reveal-ready", "scroll-visible");
      });
      // Only clear delays this effect created; keep React-provided stagger delays intact.
      generatedDelays.forEach((element) => {
        element.style.transitionDelay = "";
      });
      observed.clear();
      generatedDelays.clear();
    };
  }, []);

  return <>{children}</>;
}
