
import { useEffect, useLayoutEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaArrowUp } from "react-icons/fa6";
import "./ScrollToTop.css";

function ScrollToTop() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  const { pathname } = useLocation();

  // Automatically scroll to top whenever the page changes
  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    // Reset button progress and visibility
    setScrollProgress(0);
    setVisible(false);
  }, [pathname]);

  // Track scrolling and update progress circle
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;

      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        scrollHeight > 0
          ? (scrollTop / scrollHeight) * 100
          : 0;

      setScrollProgress(progress);
      setVisible(scrollTop > 250);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Scroll to top button click
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  const radius = 25;
  const circumference = 2 * Math.PI * radius;

  const offset =
    circumference - (scrollProgress / 100) * circumference;

  return (
    <button
      className={`tw-scroll-top ${visible ? "show" : ""}`}
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      <svg
        className="tw-scroll-progress"
        viewBox="0 0 60 60"
        aria-hidden="true"
      >
        <circle
          className="tw-scroll-track"
          cx="30"
          cy="30"
          r={radius}
        />

        <circle
          className="tw-scroll-indicator"
          cx="30"
          cy="30"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>

      <span className="tw-scroll-icon">
        <FaArrowUp />
      </span>
    </button>
  );
}

export default ScrollToTop;
