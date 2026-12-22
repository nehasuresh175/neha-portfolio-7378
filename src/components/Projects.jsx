
import {
  ArrowUpRight,
  Layers3,
  BrainCircuit,
  Wallet,
} from "lucide-react";
import { Github } from "./Icons";

const projects = [
  {
    number: "01",
    title: "SignalDesk",
    category: "AI-POWERED ISSUE MANAGEMENT",
    description:
      "An issue management and classification application designed to organize reported issues and support structured issue tracking.",
    technologies: ["React", "FastAPI", "Python", "SQLAlchemy", "SQLite"],
    icon: BrainCircuit,
    featured: true,
    github: "https://github.com/nehasuresh175/SignalDesk",
    demo: "",
  },
  {
    number: "02",
    title: "Expense Tracker",
    category: "FULL-STACK WEB APPLICATION",
    description:
      "An expense management application for recording, organizing and tracking personal and shared expenses through a web interface.",
    technologies: ["React", "JavaScript", "Node.js", "Express", "SQLite"],
    icon: Wallet,
    featured: false,
    github: "https://github.com/nehasuresh175/Expense-Tracker",
    demo: "",
  },
  {
    number: "03",
    title: "NexusIQ",
    category: "ENTERPRISE ANALYTICS DASHBOARD",
    description:
      "An interactive analytics dashboard with CSV and Excel data processing, data presentation and light and dark interface support.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    icon: Layers3,
    featured: false,
    github: "",
    demo: "",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="section-heading">
        <span className="section-label">02 / SELECTED WORK</span>
        <h2>Projects that <span>solve problems.</span></h2>
        <p>
          A selection of software applications and digital
          experiences I have developed.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => {
          const Icon = project.icon;

          return (
            <article
              className={`project-card ${
                project.featured ? "featured-project" : ""
              }`}
              key={project.number}
            >
              <div className="project-top">
                <span className="project-number">
                  PROJECT / {project.number}
                </span>

                <Icon size={27} strokeWidth={1.5} />
              </div>

              <div className="project-content">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>
              </div>

              <div className="project-tech">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-actions">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github size={16} /> Source Code
                  </a>
                ) : (
                  <span className="project-link-disabled">
                    Code not public yet
                  </span>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Projects;
