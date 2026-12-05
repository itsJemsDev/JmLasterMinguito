"use client";

export default function Navbar() {
  const links = [
    ["#about", "About"],
    ["#stack", "Stack"],
    ["#projects", "Projects"],
    ["#education", "Education"],
    ["#experience", "Experience"],
  ];
  const openContact = () => window.dispatchEvent(new Event("open-contact-modal"));

  return (
    <nav className="reference-navbar sticky z-[100]" aria-label="Main navigation">
      <div className="reference-navbar-inner">
        <a href="#home" className="navbar-brand-link">
          <span>Jems Dev</span>
        </a>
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
