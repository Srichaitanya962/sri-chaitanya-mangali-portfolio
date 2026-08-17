import SectionTitle from "./SectionTitle";
import { contact } from "../data/personal";
import "../styles/contact.css";

const LINKS = [
  { label: "Email Me", href: `mailto:${contact.email}` },
  { label: "LinkedIn", href: contact.linkedin },
  { label: "GitHub", href: contact.github },
  { label: "Instagram", href: contact.instagram },
];

function Contact() {
  return (
    <section id="contact">
      <div className="container contact__wrap">
        <SectionTitle number="07" title="Let's Connect" centered />
        <h2 className="section-title__heading reveal">
          Have a project idea or opportunity?
        </h2>
        <p className="section-sub contact__sub reveal">
          Have a project idea, collaboration opportunity or just want to
          connect? Feel free to reach out.
        </p>

        <div className="contact__links reveal">
          {LINKS.map((link) => (
            <a key={link.label} href={link.href} className="contact__link glass-card">
              <span className="contact__link-dot" />
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
