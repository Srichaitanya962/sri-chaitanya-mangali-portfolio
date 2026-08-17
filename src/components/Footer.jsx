import { personal, contact } from "../data/personal";
import "../styles/footer.css";

const SOCIALS = [
  { label: "Email", href: `mailto:${contact.email}`, icon: "✉" },
  { label: "LinkedIn", href: contact.linkedin, icon: "in" },
  { label: "GitHub", href: contact.github, icon: "gh" },
  { label: "Instagram", href: contact.instagram, icon: "ig" },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <div className="footer__name">{personal.name}</div>
          <div className="footer__role">{personal.roleShort}</div>
        </div>

        <div className="footer__tag">
          Built with code, curiosity &amp; creativity. © {year}
        </div>

        <div className="footer__socials">
          {SOCIALS.map((social) => (
            <a key={social.label} href={social.href} aria-label={social.label}>
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
