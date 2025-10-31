import "./Skills.css";

export default function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Angular",
    "Node.js",
    "SQL Server",
    "Power Platform",
    "Excel",
    "Power BI",
  ];

  return (
    <section id="skills" className="skills__section">
      <h2 className="skills__title">Skills</h2>
      <div className="skills__grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill__item">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
