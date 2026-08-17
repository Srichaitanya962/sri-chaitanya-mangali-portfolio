import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Background from "./components/Background";
import CustomCursor from "./components/CustomCursor";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Project from "./components/Project";
import Journey from "./components/Journey";
import BeyondCode from "./components/BeyondCode";
import Stats from "./components/Stats";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  // Reveal every ".reveal" element (used across sections) once it scrolls
  // into view. This one observer covers the whole page, so individual
  // components don't need to repeat this logic.
  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Background />
      <CustomCursor />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Project />
        <Journey />
        <BeyondCode />
        <Stats />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
