import "./About.css";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-content">
        <img
          src="/profile.jpg"
          alt="Percival Dzunisani"
          className="about-image"
        />
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            I’m a passionate developer based in Johannesburg, South Africa.
            Skilled in
            {" Web development technologies and power platform tools "}
            <strong>Angular, React, Node.js, .NET, and Power Platform</strong>,
            I enjoy building impactful applications that solve real-world
            problems.
          </p>
          <p>
            My focus is on writing clean, maintainable code and creating
            experiences that are both functional and visually appealing.
          </p>
          <a href="../public/Maila_CV.pdf" className="btn primary" download>
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
