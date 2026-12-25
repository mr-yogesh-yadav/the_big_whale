import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaHandshake,
  FaChartLine,
  FaBuilding,
  FaMagnifyingGlass,
  FaShieldHalved,
  FaArrowRight,
  FaLightbulb,
  FaCircleCheck,
} from "react-icons/fa6";
import Reveal from "./Reveal";
import "./Investor.css";

const INVESTOR_BENEFITS = [
  {
    icon: FaBuilding,
    number: "01",
    title: "Discover Businesses",
    description:
      "Explore businesses from different industries and understand their goals, ideas and growth plans.",
  },
  {
    icon: FaMagnifyingGlass,
    number: "02",
    title: "Explore Opportunities",
    description:
      "Discover potential business opportunities that may align with your interests.",
  },
  {
    icon: FaHandshake,
    number: "03",
    title: "Build Connections",
    description:
      "Connect with business owners and start meaningful conversations about possible collaborations.",
  },
  {
    icon: FaChartLine,
    number: "04",
    title: "Explore Growth Potential",
    description:
      "Learn about business plans, objectives and potential growth opportunities before making decisions.",
  },
];

function Investor() {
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
          setParallax(Math.min(Math.max(raw, 0), 1) - 0.5);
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
      className="tw-investor"
      id="investors"
      ref={sectionRef}
      style={{ "--inv-p": parallax.toFixed(4) }}
    >
      <div className="tw-investor-container">
        <div className="tw-investor-heading">
          <Reveal direction="down" distance={24} duration={700}>
            <span className="tw-investor-tag">
              <FaHandshake />
              FOR POTENTIAL INVESTORS
            </span>
          </Reveal>

          <Reveal direction="skew" distance={36} duration={850} delay={90}>
            <h2>
              Discover Businesses.
              <span> Explore Possibilities.</span>
            </h2>
          </Reveal>

          <Reveal direction="up" distance={26} duration={800} delay={170}>
            <p>
              Find opportunities to connect with businesses, understand their
              vision and explore potential collaborations.
            </p>
          </Reveal>
        </div>

        <div className="tw-investor-main">
          <Reveal direction="left" distance={42} duration={880} className="tw-inv-col-left">
            <div className="tw-investor-visual">
              <div className="tw-investor-visual-glow" />
              <div className="tw-investor-ring tw-ring-outer" />
              <div className="tw-investor-ring tw-ring-inner" />

              <div className="tw-investor-visual-content">
                <span className="tw-investor-visual-label">
                  THE BIG WHALE SHOW
                </span>

                <div className="tw-investor-visual-icon">
                  <FaLightbulb />
                </div>

                <h3>
                  Every Great Business
                  <span> Starts With An Opportunity.</span>
                </h3>

                <p>
                  Connect with entrepreneurs, explore ideas and discover
                  possibilities for meaningful partnerships.
                </p>

                <div className="tw-investor-visual-bottom">
                  <span>
                    <FaCircleCheck />
                    Business Connections
                  </span>

                  <span>
                    <FaCircleCheck />
                    Growth Possibilities
                  </span>
                </div>
              </div>

              <div className="tw-investor-floating-card">
                <span className="tw-investor-floating-icon">
                  <FaHandshake />
                </span>

                <div>
                  <strong>Build Connections</strong>
                  <small>Explore mutual opportunities</small>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="tw-investor-content">
            <Reveal direction="right" distance={34} duration={800}>
              <div className="tw-investor-intro-box">
                <span className="tw-investor-small-label">
                  EXPLORE WITH CONFIDENCE
                </span>

                <h3>
                  More Than Just
                  <span> Business Connections.</span>
                </h3>

                <p className="tw-investor-description">
                  The Big Whale Show provides a platform where potential investors
                  and business owners can discover each other and explore
                  possible opportunities.
                </p>
              </div>
            </Reveal>

            <div className="tw-investor-benefits">
              {INVESTOR_BENEFITS.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <Reveal
                    key={benefit.number}
                    direction="up"
                    distance={30}
                    duration={760}
                    delay={140 + index * 95}
                    className="tw-inv-benefit-wrap"
                  >
                    <div className="tw-investor-benefit">
                      <div className="tw-investor-benefit-top">
                        <div className="tw-investor-benefit-icon">
                          <Icon />
                        </div>
                        <span className="tw-investor-step-badge">
                          {benefit.number}
                        </span>
                      </div>

                      <div className="tw-investor-benefit-text">
                        <h4>{benefit.title}</h4>
                        <p>{benefit.description}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        <Reveal direction="up" distance={26} duration={800}>
          <div className="tw-investor-footer-bar">
            <div className="tw-investor-note">
              <FaShieldHalved />
              <p>
                All investment decisions should be based on independent research,
                due diligence and mutual agreement. Connections through this
                platform do not guarantee returns or investment outcomes.
              </p>
            </div>

            <Link to="/contact" className="tw-investor-button">
              <span>Connect With Us</span>
              <FaArrowRight />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Investor;