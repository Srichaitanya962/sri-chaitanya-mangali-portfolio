import "../styles/skills.css";

const LEVEL_LABEL = {
  comfortable: "Comfortable",
  working: "Working Knowledge",
  learning: "Learning",
};

/**
 * A single skill pill: the skill name plus an honest level label
 * (never a fake percentage).
 */
function SkillCard({ name, level }) {
  return (
    <div className="skill-card glass-card">
      <span className="skill-card__name">{name}</span>
      <span className={`skill-card__level skill-card__level--${level}`}>
        {LEVEL_LABEL[level]}
      </span>
    </div>
  );
}

export default SkillCard;
