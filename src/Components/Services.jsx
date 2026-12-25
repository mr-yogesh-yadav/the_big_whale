import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBuilding,
  FaHandshake,
  FaChartLine,
  FaArrowRight,
  FaCheck,
} from "react-icons/fa6";
import Reveal from "./Reveal";
import "./Services.css";

const SERVICES = [
  {
    number: "01",
    icon: FaBuilding,
    title: "Business Funding Connections",
    description:
      "Connect your business with potential investors who may be interested in supporting your business goals and expansion plans.",
    points: [
      "Present your business requirements",
      "Share your funding objectives",
      "Connect with potential investors",
    ],
  },
  {
    number: "02",
    icon: FaHandshake,
    title: "Investor Opportunities",
    description:
      "Explore business proposals and discover potential opportunities to connect with entrepreneurs across different industries.",
    points: [
      "Explore business proposals",
      "Discover different industries",
      "Connect with business owners",
    ],
  },
  {
    number: "03",
    icon: FaChartLine,
    title: "Business Visibility",
    description:
      "Present your business vision, plans and funding requirements through a structured platform designed for meaningful connections.",
    points: [
      "Showcase your business idea",
      "Highlight growth plans",
      "Build meaningful connections",
    ],
  },
];

function Services() {
  const gridRef = useRef(null);
  const [cardProgress, setCardProgress] = useState([0, 0, 0]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = null;

    const updateStack = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        const grid = gridRef.current;
        if (grid) {
          const cards = Array.from(grid.querySelectorAll(".tw-service-card"));
          const stickyTop = window.innerWidth <= 600 ? 75 : window.innerWidth <= 768 ? 85 : 105;

          const next = cards.map((card, idx) => {
            const nextCard = cards[idx + 1];
            if (!nextCard) return 0;

            const nextRect = nextCard.getBoundingClientRect();
            const cardRect = card.getBoundingClientRect();
            const isStuck = cardRect.top <= stickyTop + 2;
            if (!isStuck) return 0;

            const overlapDistance = Math.max(cardRect.height * 0.65, 220);
            const raw = 1 - Math.max(nextRect.top - stickyTop, 0) / overlapDistance;
            return Math.min(Math.max(raw, 0), 1);
          });

          setCardProgress(next);
        }
        rafId = null;
      });
    };

    updateStack();
    window.addEventListener("scroll", updateStack, { passive: true });
    window.addEventListener("resize", updateStack, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateStack);
      window.removeEventListener("resize", updateStack);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="tw-services" id="opportunities">
      <div className="tw-services-container">
        <div className="tw-services-heading">
          <Reveal direction="down" distance={24} duration={700}>
            <span className="tw-section-tag">WHAT WE OFFER</span>
          </Reveal>

          <Reveal direction="skew" distance={36} duration={850} delay={90}>
            <h2>
              Opportunities That
              <span> Move Business Forward.</span>
            </h2>
          </Reveal>

          <Reveal direction="up" distance={26} duration={800} delay={180}>
            <p>
              We bring business owners and potential investors together through
              meaningful connections and business opportunities.
            </p>
          </Reveal>
        </div>

        <div className="tw-services-grid" ref={gridRef}>
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            const p = cardProgress[index] || 0;

            return (
              <Reveal
                key={service.number}
                direction="up"
                distance={36}
                duration={800}
                delay={index * 110}
                className="tw-stack-reveal-wrap"
              >
                <article
                  className={`tw-service-card tw-stack-card-${index + 1}`}
                  style={{ "--stack-p": p.toFixed(4) }}
                >
                  <div className="tw-service-top">
                    <span className="tw-service-number">/ {service.number}</span>
                    <div className="tw-service-icon">
                      <Icon />
                    </div>
                  </div>

                  <span className="tw-service-label">THE BIG WHALE SHOW</span>
                  <h3>{service.title}</h3>
                  <p className="tw-service-description">{service.description}</p>

                  <div className="tw-service-divider" />

                  <ul>
                    {service.points.map((point) => (
                      <li key={point}>
                        <span className="tw-service-check">
                          <FaCheck />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <Link to="/how-it-works" className="tw-service-link">
                    Explore More
                    <FaArrowRight />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal direction="up" distance={28} duration={800}>
          <div className="tw-services-bottom">
            <div>
              <span className="tw-bottom-dot" />
              <p>One platform. Different possibilities.</p>
            </div>

            <Link to="/contact" className="tw-btn-primary">
              Get Started
              <FaArrowRight />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Services;