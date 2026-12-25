import { useEffect, useRef, useState } from "react";
import {
  FaBuilding,
  FaUserTie,
  FaFileLines,
  FaMagnifyingGlass,
  FaHandshake,
  FaArrowRight,
  FaCircleCheck,
  FaChartLine,
} from "react-icons/fa6";
import Reveal from "./Reveal";
import "./HowItWorks.css";

const STEP_GROUPS = [
  {
    id: "business",
    label: "FOR ENTREPRENEURS",
    shortLabel: "Business Owners",
    title: "For Business Owners",
    subtitle: "Take the next step towards exploring funding opportunities.",
    icon: FaBuilding,
    steps: [
      {
        number: "01",
        icon: FaUserTie,
        title: "Share Your Business",
        description:
          "Tell us about your business, its goals and the funding support you are looking for.",
      },
      {
        number: "02",
        icon: FaFileLines,
        title: "Submit Your Details",
        description:
          "Provide the required business information so your application can be reviewed.",
      },
      {
        number: "03",
        icon: FaMagnifyingGlass,
        title: "Application Review",
        description:
          "Our platform reviews the submitted information and explores suitable connection opportunities.",
      },
      {
        number: "04",
        icon: FaHandshake,
        title: "Connect & Explore",
        description:
          "Explore potential investor connections and discuss opportunities directly.",
      },
    ],
  },
  {
    id: "investor",
    label: "FOR INVESTORS",
    shortLabel: "Potential Investors",
    title: "For Potential Investors",
    subtitle: "Discover businesses and explore meaningful connections.",
    icon: FaHandshake,
    steps: [
      {
        number: "01",
        icon: FaUserTie,
        title: "Get in Touch",
        description:
          "Share your interest in discovering business and investment opportunities.",
      },
      {
        number: "02",
        icon: FaFileLines,
        title: "Share Your Interests",
        description:
          "Tell us about your preferred business categories and investment interests.",
      },
      {
        number: "03",
        icon: FaMagnifyingGlass,
        title: "Explore Businesses",
        description:
          "Discover business profiles and opportunities that may match your interests.",
      },
      {
        number: "04",
        icon: FaHandshake,
        title: "Build Connections",
        description:
          "Connect with business owners and discuss potential opportunities.",
      },
    ],
  },
];

function HowItWorks() {
  const [activeTab, setActiveTab] = useState("business");
  const sectionRef = useRef(null);
  const [parallax, setParallax] = useState(0);

  const activeGroup =
    STEP_GROUPS.find((group) => group.id === activeTab) || STEP_GROUPS[0];
  const ActiveGroupIcon = activeGroup.icon;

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
      className="tw-how"
      id="how-it-works"
      ref={sectionRef}
      style={{ "--how-p": parallax.toFixed(4) }}
    >
      <div className="tw-how-bg-orb tw-how-orb-blue" />
      <div className="tw-how-bg-orb tw-how-orb-gold" />

      <div className="tw-how-container">
        <div className="tw-how-top-row">
          <Reveal direction="skew" distance={34} duration={800}>
            <div className="tw-how-heading">
              <span className="tw-section-tag">
                <FaChartLine /> HOW IT WORKS
              </span>
              <h2>
                Simple Steps.
                <span> Meaningful Connections.</span>
              </h2>
              <p>
                Whether you are building a business or exploring opportunities,
                getting started with The Big Whale Show is simple.
              </p>
            </div>
          </Reveal>

          <Reveal direction="left" distance={30} duration={800} delay={120}>
            <div
              className="tw-how-tabs"
              role="tablist"
              aria-label="How it works audience switch"
            >
              <div
                className={`tw-how-tab-indicator ${
                  activeTab === "investor" ? "is-investor" : ""
                }`}
              />
              {STEP_GROUPS.map((group) => {
                const Icon = group.icon;
                const isActive = group.id === activeTab;

                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`tw-how-tab-btn ${isActive ? "active" : ""}`}
                    onClick={() => setActiveTab(group.id)}
                  >
                    <Icon />
                    <span>{group.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <div
          key={activeGroup.id}
          className={`tw-how-stage ${
            activeGroup.id === "investor" ? "is-investor" : "is-business"
          }`}
        >
          <div className="tw-how-stage-banner">
            <div className="tw-how-banner-left">
              <span className="tw-how-label">{activeGroup.label}</span>
              <h3>{activeGroup.title}</h3>
              <p>{activeGroup.subtitle}</p>
            </div>

            <div className="tw-how-banner-right">
              <div className="tw-how-block-icon">
                <ActiveGroupIcon />
              </div>
              <span className="tw-how-step-count">04 STEPS</span>
            </div>
          </div>

          <div className="tw-how-timeline">
            <div className="tw-how-timeline-line" />

            {activeGroup.steps.map((step, index) => {
              const StepIcon = step.icon;

              return (
                <article
                  key={step.number}
                  className="tw-how-card"
                  style={{ "--step-index": index }}
                >
                  <span className="tw-how-watermark" aria-hidden="true">
                    {step.number}
                  </span>

                  <div className="tw-how-card-head">
                    <div className="tw-how-icon-wrap">
                      <span className="tw-how-icon">
                        <StepIcon />
                      </span>
                    </div>
                    <span className="tw-how-pill">STEP {step.number}</span>
                  </div>

                  <h4>{step.title}</h4>
                  <p>{step.description}</p>

                  {index !== activeGroup.steps.length - 1 && (
                    <span className="tw-how-connector" aria-hidden="true">
                      <FaArrowRight />
                    </span>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        <Reveal direction="up" distance={24} duration={750}>
          <div className="tw-how-note">
            <div className="tw-how-note-icon">
              <FaCircleCheck />
            </div>
            <p>
              We help facilitate connections. Funding, investment decisions and
              agreements remain subject to independent review and mutual consent.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default HowItWorks;