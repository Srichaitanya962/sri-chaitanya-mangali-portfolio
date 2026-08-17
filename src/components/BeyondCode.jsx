import SectionTitle from "./SectionTitle";
import { creativeTools } from "../data/personal";
import "../styles/beyond-code.css";

function BeyondCode() {
  return (
    <section id="beyond">
      <div className="container">
        <SectionTitle number="06" title="Beyond Code" heading="Technical + creative." />

        <div className="beyond-code__wrap glass-card reveal">
          <div className="beyond-code__left">
            <p>
              Alongside development, I enjoy visual design and content
              creation — a small creative toolkit that complements the code.
            </p>
          </div>

          <div className="beyond-code__tags">
            {creativeTools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default BeyondCode;
