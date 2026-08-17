import SectionTitle from "./SectionTitle";
import SkillCard from "./SkillCard";
import { skillGroups } from "../data/skills";
import "../styles/skills.css";

function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <SectionTitle
          number="03"
          title="Technical Skills"
          heading="Tools I build with."
        />
        <p className="section-sub reveal">
          A working toolkit shaped by coursework and hands-on projects — growing with every build.
        </p>

        <div className="skills__groups">
          {skillGroups.map((group) => (
            <div key={group.category} className="reveal">
              <div className="skills__group-label">{group.category}</div>
              <div className="skills__cards">
                {group.items.map((skill) => (
                  <SkillCard key={skill.name} {...skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
