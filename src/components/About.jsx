import SectionTitle from "./SectionTitle";
import { personal, aboutHighlights } from "../data/personal";
import "../styles/about.css";

function About() {
  return (
    <section id="about">
      <div className="container">
        <SectionTitle number="01" title="About Me" />

        <div className="about__grid">
          <p className="about__text reveal">{personal.about}</p>

          <div className="about__highlights reveal">
            {aboutHighlights.map((label, index) => (
              <div key={label} className="about__chip glass-card">
                <span className="about__chip-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="about__chip-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
