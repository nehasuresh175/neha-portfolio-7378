import "./App.css";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <section id="home" className="hero-placeholder">
          <p>NEHA GOPI SURESH KUMAR</p>

          <h1>
            Building digital experiences
            <br />
            through technology and design.
          </h1>

          <p>Software Engineering | Frontend Development | UI/UX</p>
        </section>

        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </>
  );
}

export default App;