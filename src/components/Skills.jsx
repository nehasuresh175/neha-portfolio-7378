
import {
  Code2,
  Monitor,
  Server,
  Database,
  Palette,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    title: "Programming Languages",
    description: "Core programming and application logic",
    icon: Code2,
    skills: ["Java", "Python", "JavaScript"],
  },
  {
    title: "Frontend Development",
    description: "Building responsive web applications",
    icon: Monitor,
    skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    description: "Server-side development and API integration",
    icon: Server,
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs"],
  },
  {
    title: "Database Technologies",
    description: "Data storage and database management",
    icon: Database,
    skills: ["SQL", "SQLite", "Prisma", "SQLAlchemy"],
  },
  {
    title: "UI/UX Design",
    description: "Designing intuitive digital experiences",
    icon: Palette,
    skills: ["Figma", "Wireframing", "Prototyping", "Responsive Design"],
  },
  {
    title: "Developer Tools",
    description: "Development and collaboration workflow",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Postman"],
  },
];

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="section-heading">
        <span className="section-label">03 / TECHNICAL EXPERTISE</span>

        <h2>Tools I use to <span>build.</span></h2>

        <p>
          Technologies and tools I work with across software
          development, application engineering and digital design.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <article className="skill-card" key={group.title}>
              <div className="skill-card-header">
                <div className="skill-icon">
                  <Icon size={22} />
                </div>

                <span className="skill-index">
                  0{index + 1}
                </span>
              </div>

              <h3>{group.title}</h3>

              <p>{group.description}</p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
