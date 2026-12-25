import { useEffect, useRef } from "react";
import "./Reveal.css";

function Reveal({
  children,
  delay = 0,
  duration = 850,
  direction = "up",
  distance = 44,
  once = true,
  threshold = 0.14,
  className = "",
}) {
  const revealRef = useRef(null);

  useEffect(() => {
    const element = revealRef.current;
    if (!element) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      element.classList.add("show");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("show");
          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          element.classList.remove("show");
        }
      },
      { threshold }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [once, threshold]);

  return (
    <div
      ref={revealRef}
      className={`reveal reveal-${direction} ${className}`.trim()}
      style={{
        "--delay": `${delay}ms`,
        "--duration": `${duration}ms`,
        "--distance": `${distance}px`,
      }}
    >
      {children}
    </div>
  );
}

export default Reveal;