import { useEffect, useRef } from "react";
import "../styles/cursor.css";

/**
 * A small dot + a soft trailing ring that follows the mouse.
 * Automatically disabled on touch/mobile devices (see cursor.css
 * and the width check below).
 */
function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 861px)").matches;
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (!isDesktop || isTouch) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let frameId;

    function handleMove(e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    }

    function loop() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      frameId = requestAnimationFrame(loop);
    }

    function handleEnter() {
      ring.classList.add("hover");
    }
    function handleLeave() {
      ring.classList.remove("hover");
    }

    window.addEventListener("mousemove", handleMove);
    loop();

    const hoverTargets = document.querySelectorAll(
      "a, button, .skill-card, .glass-card"
    );
    hoverTargets.forEach((el) => {
      el.addEventListener("mouseenter", handleEnter);
      el.addEventListener("mouseleave", handleLeave);
    });

    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(frameId);
      hoverTargets.forEach((el) => {
        el.removeEventListener("mouseenter", handleEnter);
        el.removeEventListener("mouseleave", handleLeave);
      });
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}

export default CustomCursor;
