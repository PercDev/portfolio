import React from "react";
import "./Projects.css";

const projects = [
  {
    title: "Financial Advisor Dashboard",
    description:
      "A full-stack application built with Angular, .NET, and SQL Server to manage clients, agents, and financial data.",
    tech: ["Angular", ".NET", "SQL Server"],
    link: "https://github.com/yourusername/financial-dashboard",
  },
  {
    title: "ToDo Manager",
    description:
      "A simple React app with Local Storage integration for managing daily tasks efficiently.",
    tech: ["React", "CSS"],
    link: "https://yourtodoapp.vercel.app/",
  },
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio built with React and Tailwind to showcase skills, experience, and projects.",
    tech: ["React", "Tailwind"],
    link: "https://yourportfolio.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((proj, index) => (
          <div key={index} className="project-card">
            <h3>{proj.title}</h3>
            <p>{proj.description}</p>
            <ul className="tech-list">
              {proj.tech.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
            <a
              href={proj.link}
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
