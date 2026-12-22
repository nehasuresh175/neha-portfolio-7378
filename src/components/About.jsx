
import { ArrowUpRight, Code2, Lightbulb, Layout } from "lucide-react";

function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-heading">
        <span className="section-label">01 / ABOUT ME</span>
        <h2>A little about <span>myself.</span></h2>
      </div>

      <div className="about-grid">
        <div className="about-content">
          <h3>
            Engineering solutions.
            <br />
            Designing experiences.
          </h3>

          <p>
            I am Neha, a final-year B.Tech Information Technology
            student interested in building meaningful software
            applications and intuitive digital experiences.
          </p>

          <p>
            My work combines frontend development, backend
            fundamentals, problem-solving and user-centred design.
            I enjoy turning ideas into functional applications
            through structured engineering and continuous learning.
          </p>

          <a
            href="https://github.com/nehasuresh175"
            target="_blank"
            rel="noreferrer"
            className="about-link"
          >
            Explore my GitHub <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="about-cards">
          <div className="about-card">
            <Code2 size={25} />
            <h4>Development</h4>
            <p>Building responsive and functional web applications.</p>
          </div>

          <div className="about-card">
            <Lightbulb size={25} />
            <h4>Problem Solving</h4>
            <p>Approaching technical challenges with logical thinking.</p>
          </div>

          <div className="about-card">
            <Layout size={25} />
            <h4>Design Thinking</h4>
            <p>Creating accessible and intuitive user experiences.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
