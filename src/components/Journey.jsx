import SectionTitle from "./SectionTitle";
import { journey } from "../data/personal";
import "../styles/journey.css";

function Journey() {
  return (
    <section id="journey">
      <div className="container">
        <SectionTitle number="05" title="My Journey" heading="Development journey." />

        <div className="journey__timeline">
          {journey.map((step) => (
            <div key={step.title} className="journey__item reveal">
              <div className="journey__dot" />
              <h4>{step.title}</h4>
              <p>{step.description}</p>
              {step.tags && (
                <div className="journey__tags">
                  {step.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Journey;
