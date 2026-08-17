import { useEffect, useRef } from "react";
import "../styles/background.css";

/**
 * Fixed page background: a faint grid plus a slow-moving
 * particle canvas. Purely decorative — no layout logic here.
 */
function Background() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width, height, animationId;
    const particles = [];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const count = reduceMotion ? 0 : window.innerWidth < 700 ? 26 : 55;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.4,
        vy: Math.random() * 0.18 + 0.04,
        vx: (Math.random() - 0.5) * 0.06,
        a: Math.random() * 0.5 + 0.15,
      });
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(94, 234, 212, ${p.a})`;
        ctx.fill();
      });
      animationId = requestAnimationFrame(draw);
    }
    if (!reduceMotion) draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      <div className="background__grid" />
      <canvas ref={canvasRef} className="background__canvas" />
    </>
  );
}

export default Background;
