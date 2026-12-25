import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBullseye,
  FaHandshake,
  FaLightbulb,
  FaArrowRight,
  FaCheck,
  FaBuilding,
} from "react-icons/fa6";
import Reveal from "./Reveal";
import "./About.css";

const ABOUT_PILLARS = [
  {
    step: "01",
    icon: FaBullseye,
    title: "Our Mission",
    desc: "To create meaningful connections between businesses and potential investors.",
  },
  {
    step: "02",
    icon: FaLightbulb,
    title: "Our Vision",
    desc: "To make business opportunities more accessible through a connected platform.",
  },
];

const HIGHLIGHTS = [
  {
    icon: FaBuilding,
    title: "All Business Sectors",
    desc: "Opportunities across industries",
  },
  {
    icon: FaHandshake,
    title: "Investor Connections",
    desc: "Connect with potential investors",
  },
  {
    icon: FaCheck,
    title: "Application Review",
    desc: "Business details reviewed by the platform",
  },
];

function About() {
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
          const vh = window.innerHeight || 1;
          const raw = (vh - rect.top) / (vh + rect.height);
          const clamped = Math.min(Math.max(raw, 0), 1) - 0.5;
          setParallax(clamped);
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
      className="tw-about"
      id="about"
      ref={sectionRef}
      style={{ "--about-p": parallax.toFixed(4) }}
    >
      <Reveal direction="down" distance={24} duration={700}>
        <div className="tw-section-label">
          <span />
          ABOUT THE BIG WHALE SHOW
          <span />
        </div>
      </Reveal>

      <div className="tw-about-container">
        <div className="tw-about-left">
          {/* <div className="tw-about-decor" /> */}

          <Reveal
            direction="zoom"
            distance={30}
            duration={900}
            className="tw-about-media-wrap"
          >
            <div className="tw-about-image tw-about-video">
              <iframe
                src="https://www.youtube.com/embed/NmoPRbtyWN4?controls=1&rel=0&playsinline=1"
                title="The Big Whale Show - About Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </Reveal>

          {/* <div className="tw-about-floating">
            <div className="tw-about-floating-icon">
              <FaHandshake />
            </div>
            <div>
              <h3>Stronger Connections</h3>
              <p>Businesses meet potential investors</p>
            </div>
          </div> */}
        </div>

        <div className="tw-about-content">
          <Reveal direction="skew" distance={38} duration={850} delay={60}>
            <h2 className="tw-about-heading">
              Connecting Vision
              <br />
              With <span>Opportunity.</span>
            </h2>
          </Reveal>

          <Reveal direction="up" distance={28} duration={800} delay={150}>
            <p className="tw-about-text">
              The Big Whale Show is a business funding connection platform
              designed to bring entrepreneurs and potential investors onto one
              platform.
            </p>
          </Reveal>

          <Reveal direction="up" distance={28} duration={800} delay={220}>
            <p className="tw-about-text">
              We aim to make it easier for businesses to present their ideas,
              share their growth plans and connect with potential investment
              opportunities.
            </p>
          </Reveal>

          <div className="tw-about-features">
            {ABOUT_PILLARS.map(({ step, icon: Icon, title, desc }, index) => (
              <Reveal
                key={title}
                direction="left"
                distance={32}
                duration={780}
                delay={280 + index * 100}
              >
                <div className="tw-about-feature">
                  <div className="tw-feature-icon">
                    <Icon />
                  </div>
                  <div className="tw-feature-body">
                    <div className="tw-feature-top">
                      <h3>{title}</h3>
                      <span className="tw-feature-step">{step}</span>
                    </div>
                    <p>{desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal direction="up" distance={24} duration={750} delay={480}>
            <Link to="/how-it-works" className="tw-about-link">
              <span>Discover How It Works</span>
              <span className="tw-about-link-icon">
                <FaArrowRight />
              </span>
            </Link>
          </Reveal>
        </div>
      </div>

      <div className="tw-about-highlights">
        {HIGHLIGHTS.map(({ icon: Icon, title, desc }, index) => (
          <Reveal
            key={title}
            direction="up"
            distance={28}
            duration={760}
            delay={index * 110}
          >
            <div className="tw-highlight-item">
              <div className="tw-highlight-icon">
                <Icon />
              </div>
              <div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default About;