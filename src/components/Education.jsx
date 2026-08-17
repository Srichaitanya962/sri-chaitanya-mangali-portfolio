import SectionTitle from "./SectionTitle";
import { personal } from "../data/personal";
import "../styles/education.css";

function Education() {
  return (
    <section id="education">
      <div className="container">
        <SectionTitle
          number="02"
          title="Education"
          heading="A foundation built on fundamentals."
        />

        <div className="education__card glass-card reveal">
          <div>
            <div className="education__tag">Diploma Certificate</div>
            <h3 className="education__title">{personal.education}</h3>

            <div className="education__meta">
              <span>
                Student ID <b>{personal.studentId}</b>
              </span>
              <span>
                Completion Year <b>{personal.completionYear}</b>
              </span>
              <span>
                Specialization <b>{personal.specialization}</b>
              </span>
            </div>

            <div className="education__college">🏛 {personal.college}</div>
          </div>

          <div className="education__percent">
            <div className="education__percent-num">{personal.percentage}</div>
            <div className="education__percent-cap">Diploma Percentage</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
