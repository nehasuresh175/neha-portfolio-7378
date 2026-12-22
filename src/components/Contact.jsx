import { Github, Linkedin } from "./Icons";

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2>Let's talk.</h2>
      <p>I am open to fresher roles in UI/UX design and frontend development.</p>
      <div>
        <a href="https://linkedin.com/in/neha-gopi-suresh-kumar" target="_blank" rel="noreferrer">
          <Linkedin /> Message me on LinkedIn
        </a>
        <a href="https://github.com/nehasuresh175" target="_blank" rel="noreferrer">
          <Github /> View my GitHub
        </a>
      </div>
    </section>
  );
}

export default Contact;
