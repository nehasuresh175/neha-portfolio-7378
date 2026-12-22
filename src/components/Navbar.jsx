
import { ArrowUpRight } from "lucide-react";
import { Github, Linkedin } from "./Icons";

function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="logo">
        NEHA<span>.</span>
      </a>

      <nav className="nav-links">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="nav-socials">
        <a href="https://github.com/nehasuresh175"
           target="_blank" rel="noreferrer" aria-label="GitHub">
          <Github size={19} />
        </a>

        <a href="https://linkedin.com/in/neha-gopi-suresh-kumar"
           target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <Linkedin size={19} />
        </a>

        <a href="#contact" className="nav-contact">
          Let's Talk <ArrowUpRight size={15} />
        </a>
      </div>
    </header>
  );
}

export default Navbar;
