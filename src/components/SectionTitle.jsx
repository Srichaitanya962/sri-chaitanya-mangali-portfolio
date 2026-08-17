import "../styles/section-title.css";

/**
 * Reusable heading used at the top of every section.
 *
 * Usage:
 *   <SectionTitle number="01" title="About Me" />
 *   <SectionTitle number="01" title="About Me" heading="A short headline" />
 */
function SectionTitle({ number, title, heading, centered = false }) {
  return (
    <div className={centered ? "section-title--centered" : undefined}>
      <div className="section-title__eyebrow reveal">
        {number} — {title}
      </div>
      {heading && <h2 className="section-title__heading reveal">{heading}</h2>}
    </div>
  );
}

export default SectionTitle;
