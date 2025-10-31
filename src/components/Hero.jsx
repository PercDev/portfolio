import "./Hero.css";

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1>
          Hi, I’m <span className="highlight">Percival Dzunisani</span>
        </h1>
        <h2>Full-Stack Developer | Power Platform Specialist</h2>
        <p>
          I build modern web applications using Angular, Node.js, React, and
          .NET. Passionate about automation, data integration, and user-friendly
          design.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn primary">
            View Projects
          </a>
          <a href="#contact" className="btn secondary">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
