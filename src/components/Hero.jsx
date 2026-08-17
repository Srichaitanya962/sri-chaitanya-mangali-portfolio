import { useRef } from "react";
import { motion } from "framer-motion";
import HeroScene from "./3d/HeroScene";
import { personal } from "../data/personal";
import "../styles/hero.css";

function Hero() {
  const frameRef = useRef(null);

  // Simple mouse-tilt parallax on the portrait. Disabled implicitly
  // on touch devices since there is no mousemove event there.
  function handleMouseMove(e) {
    const el = frameRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateY(${px * 10}deg) rotateX(${-py * 10}deg)`;
  }

  function handleMouseLeave() {
    const el = frameRef.current;
    if (el) el.style.transform = "rotateY(0) rotateX(0)";
  }

  return (
    <section className="hero" id="home">
      <div className="container hero__inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="hero__eyebrow">
            <span className="hero__pulse" />
            Diploma CSE Student {personal.studentId}
          </div>

          <h1 className="hero__title">
            <span>{personal.name.split(" ")[0].toUpperCase()}</span>
            <span>{personal.name.split(" ").slice(1).join(" ").toUpperCase()}</span>
          </h1>

          <div className="hero__role">{personal.role}</div>
          <div className="hero__tagline">{personal.tagline}</div>
          <p className="hero__intro">{personal.intro}</p>

          <div className="hero__buttons">
            <a href="#project" className="btn-primary">
              View My Project
            </a>
            <a href="#contact" className="btn-secondary">
              Let's Connect
            </a>
          </div>

          <div className="hero__scroll-hint">
            Scroll to explore <span>↓</span>
          </div>
        </motion.div>

        <div
          className="hero__stage"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="hero__scene-canvas">
            <HeroScene />
          </div>

          <div ref={frameRef} className="hero__portrait-frame">
            <img src={personal.photo} alt={personal.name} />
            <div className="hero__portrait-plate" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
