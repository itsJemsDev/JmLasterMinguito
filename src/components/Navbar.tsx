"use client";

import { useEffect, useRef } from "react";
import ScrollToTopLink from "@/components/ScrollToTopLink";

export default function Navbar() {
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY;

      if (y <= 80) {
        nav.classList.remove("navbar-hidden");
        lastY = y;
      } else if (Math.abs(delta) > 6) {
        if (delta < 0) {
          nav.classList.add("navbar-hidden");
        } else {
          nav.classList.remove("navbar-hidden");
        }
        lastY = y;
      }

      frame = 0;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      nav.classList.remove("navbar-hidden");
    };
  }, []);

  const links = [
    ["#about", "About"],
    ["#stack", "Stack"],
    ["#projects", "Projects"],
    ["#education", "Education"],
    ["#experience", "Experience"],
  ];
  const openContact = () => window.dispatchEvent(new Event("open-contact-modal"));

  return (
    <nav ref={navRef} className="reference-navbar sticky z-[100]" aria-label="Main navigation">
      <div className="reference-navbar-inner">
        <ScrollToTopLink className="navbar-brand-link">
          <span>Jems Dev</span>
        </ScrollToTopLink>
        <div className="reference-navbar-links">
          {links.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </div>
        <button type="button" onClick={openContact} className="navbar-contact-link navbar-contact-desktop">
          Get in Touch
        </button>
        <button type="button" onClick={openContact} className="navbar-contact-link navbar-contact-mobile">
          Contact
        </button>
      </div>
    </nav>
  );
}
