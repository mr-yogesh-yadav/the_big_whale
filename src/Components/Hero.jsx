import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaHandshake,
} from "react-icons/fa6";
import heroVideo from "../assets/hero-video.webm";
import "./Hero.css";

const HERO_PILLARS = [
  { num: "01", label: "BUSINESS OWNERS" },
  { num: "02", label: "POTENTIAL INVESTORS" },
  { num: "03", label: "MEANINGFUL CONNECTIONS" },
];

function Hero() {
  const sectionRef = useRef(null);
  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (el) {
          const rect = el.getBoundingClientRect();
          const progress = Math.min(
            Math.max(-rect.top / window.innerHeight, 0),
            1.4
          );
          setParallax(progress);
        }
        rafId = null;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      className="tw-hero"
      id="home"
      ref={sectionRef}
      style={{ "--hero-p": parallax.toFixed(4) }}
    >
      <video
        className="tw-hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source src={heroVideo} type="video/webm" />
      </video>

      <div className="tw-hero-overlay" />
      <div className="tw-hero-glow tw-glow-blue" />
      <div className="tw-hero-glow tw-glow-gold" />
      <div className="tw-hero-grid" />

      <div className="tw-hero-container">
        <div className="tw-hero-content">
          <div className="tw-hero-tag tw-stagger-1">
            <span className="tw-tag-dot" />
            <span>CONNECTING BUSINESSES WITH OPPORTUNITIES</span>
          </div>

          <h1 className="tw-hero-title tw-stagger-2">
            Where Great Businesses Meet
            <br />
            <span>Big Opportunities.</span>
          </h1>

          <p className="tw-hero-description tw-stagger-3">
            Every great business starts with a vision. We help connect ambitious
            entrepreneurs with potential investors to explore opportunities for
            the next stage of growth.
          </p>

          <div className="tw-hero-actions tw-stagger-4">
            <Link to="/contact" className="tw-btn-primary">
              <span>Explore Funding</span>
              <span className="tw-btn-icon-circle">
                <FaArrowRight />
              </span>
            </Link>

            <Link to="/opportunities" className="tw-btn-secondary">
              <span>Discover More</span>
              <FaArrowUpRightFromSquare />
            </Link>
          </div>

          <div className="tw-hero-bottom-info tw-stagger-5">
            <div className="tw-info-icon">
              <FaHandshake />
            </div>
            <div>
              <h4>One Platform. New Possibilities.</h4>
              <p>Bringing business owners and potential investors together.</p>
            </div>
          </div>
        </div>
      </div>

      {/* <div className="tw-hero-bottom">
        {HERO_PILLARS.map((item, index) => (
          <div className="tw-bottom-group" key={item.num}>
            <div className="tw-bottom-item">
              <span className="tw-bottom-num">{item.num}</span>
              <span>{item.label}</span>
            </div>
            {index < HERO_PILLARS.length - 1 && (
              <div className="tw-bottom-line" aria-hidden="true" />
            )}
          </div>
        ))}
      </div> */}
    </section>
  );
}

export default Hero;