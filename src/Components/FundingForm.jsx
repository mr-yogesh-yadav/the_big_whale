import { useEffect, useRef, useState } from "react";
import {
  FaBuilding,
  FaFileLines,
  FaShieldHalved,
  FaHandshake,
  FaIndianRupeeSign,
} from "react-icons/fa6";
import Reveal from "./Reveal";
import BusinessFundingForm from "./BusinessFundingForm";
import "./FundingForm.css";

const BENEFITS = [
  {
    icon: FaFileLines,
    title: "Share Your Requirements",
    desc: "Tell us about your business and funding needs.",
  },
  {
    icon: FaBuilding,
    title: "Business Application Review",
    desc: "Your submitted details can be reviewed by our team.",
  },
  {
    icon: FaShieldHalved,
    title: "Explore Connections",
    desc: "Explore suitable potential investor connections.",
  },
];

export default function FundingForm() {
  const sectionRef = useRef(null);
  const [parallax, setParallax] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = null;
    const update = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        const rect = sectionRef.current?.getBoundingClientRect();
        if (rect)
          setParallax(
            Math.min(
              1,
              Math.max(
                0,
                (window.innerHeight - rect.top) /
                  (window.innerHeight + rect.height),
              ),
            ) - 0.5,
          );
        frame = null;
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section
      className="tw-funding"
      id="funding"
      ref={sectionRef}
      style={{ "--fund-p": parallax }}
    >
      <div className="tw-funding-orb tw-funding-orb-blue" aria-hidden="true" />
      <div className="tw-funding-orb tw-funding-orb-gold" aria-hidden="true" />
      <div className="tw-funding-container">
        <div className="tw-funding-heading">
          <Reveal direction="down" distance={24} duration={700}>
            <span className="tw-funding-tag">
              <FaIndianRupeeSign /> FUNDING ENQUIRY
            </span>
          </Reveal>
          <Reveal direction="up" distance={24} duration={800}>
            <h2>
              Your Business Has Potential. <span>Let's Explore It.</span>
            </h2>
          </Reveal>
          <Reveal direction="up" distance={20} duration={800}>
            <p>
              Tell us about your business and funding requirements. Our team can
              review your enquiry and explore possible connections.
            </p>
          </Reveal>
        </div>
        <div className="tw-funding-layout">
          <Reveal
            direction="left"
            distance={32}
            duration={800}
            className="tw-fund-col"
          >
            <div className="tw-funding-info">
              <span className="tw-funding-small-label">
                FOR BUSINESS OWNERS
              </span>
              <h3>
                Take Your Business <span>One Step Further.</span>
              </h3>
              <p className="tw-funding-info-description">
                Every business has a story and a vision. Share yours with The
                Big Whale Show and explore potential funding connections.
              </p>
              <div className="tw-funding-benefits">
                {BENEFITS.map(({ icon: Icon, title, desc }, i) => (
                  <div className="tw-funding-benefit" key={title}>
                    <span className="tw-funding-benefit-icon">
                      <Icon />
                    </span>
                    <div className="tw-funding-benefit-body">
                      <div className="tw-funding-benefit-row">
                        <h4>{title}</h4>
                        <span className="tw-funding-step-tag">0{i + 1}</span>
                      </div>
                      <p>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="tw-funding-info-bottom">
                <span className="tw-funding-info-icon">
                  <FaHandshake />
                </span>
                <p>
                  Great businesses begin with a clear vision and meaningful
                  connections.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal
            direction="right"
            distance={32}
            duration={800}
            className="tw-fund-col"
          >
            <div className="tw-funding-form-wrapper">
              <BusinessFundingForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
