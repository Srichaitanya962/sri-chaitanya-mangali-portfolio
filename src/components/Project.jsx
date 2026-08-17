import { Fragment } from "react";
import SectionTitle from "./SectionTitle";
import RailwayScene from "./3d/RailwayScene";
import { railwayProject } from "../data/projects";
import "../styles/project.css";

function Project() {
  return (
    <section id="project">
      <div className="container">
        <SectionTitle
          number="04"
          title="Main Project"
          heading="The centerpiece build."
        />

        <div className="project__showcase reveal">
          <div className="project__hero">
            <div className="project__scene-canvas">
              <RailwayScene />
            </div>

            <div className="project__hero-content">
              <div className="project__cat">{railwayProject.category}</div>
              <h3 className="project__title">{railwayProject.title}</h3>
              <p className="project__desc">{railwayProject.description}</p>

              <div className="project__badges">
                {railwayProject.technologies.map((tech) => (
                  <span key={tech} className="project__badge">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project__links">
                <a href={railwayProject.projectLink} className="btn-primary">
                  View Project
                </a>
                <a href={railwayProject.githubLink} className="btn-secondary">
                  GitHub
                </a>
              </div>

              <div className="project__arch">
                <div className="project__arch-title">System Architecture</div>
                <div className="project__arch-steps">
                  {railwayProject.architecture.map((step, index) => (
                    <Fragment key={step.label}>
                      <div className="project__arch-step glass-card">
                        <div className="project__arch-step-label">{step.label}</div>
                        <div className="project__arch-step-detail">{step.detail}</div>
                      </div>
                      {index < railwayProject.architecture.length - 1 && (
                        <div className="project__arch-arrow" />
                      )}
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="project__features">
            {railwayProject.features.map((feature, index) => (
              <div key={feature.title} className="project__feature">
                <span className="project__feature-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4>{feature.title}</h4>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Project;
