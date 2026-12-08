export default function Hero() {
  return (
    <section id="home" className="hero-section reference-hero">
      <div className="hero-profile-start">
        <img
          src="/profile.jpg"
          alt="Jm Laster D. Minguito"
          className="hero-profile-avatar"
        />
        <h1 className="hero-profile-name">Jm Laster D. Minguito</h1>
      </div>
      <div className="hero-identity-pill">
        <span>IT Student &amp; Developer</span>
        <span className="hero-pill-divider" />
        <span>Web · Mobile · IoT</span>
      </div>
      <a href="#projects" className="reference-hero-button">
        <span className="reference-hero-label">Explore my work</span>
        <span className="reference-hero-arrow" aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
