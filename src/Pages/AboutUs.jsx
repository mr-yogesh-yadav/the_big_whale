import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaHandshake,
  FaShieldHalved,
  FaLightbulb,
  FaChartLine,
  FaBullseye,
  FaEye,
  FaBuilding,
  FaMagnifyingGlass,
  FaComments,
  FaCheck,
  FaCoins,
  FaUsers,
  FaRocket,
  FaGlobe,
  FaBriefcase,
  FaArrowTrendUp,
} from "react-icons/fa6";
import img3 from "../assets/services02.webp";
import img4 from "../assets/services01.webp";
import img5 from "../assets/img1.webp";
import Reveal from "../Components/Reveal";
import "./AboutUs.css";

const introCards = [
  {
    id: 1,
    icon: <FaHandshake />,
    tag: "WHO WE ARE",
    title: "A Platform For Connections",
    description:
      "The Big Whale Show is a business connection platform designed to bring entrepreneurs and potential investors closer together.",
    image:
      img4,
  },
  {
    id: 2,
    icon: <FaLightbulb />,
    tag: "OUR PURPOSE",
    title: "Ideas Into Opportunities",
    description:
      "Business owners can present their ideas and explore funding opportunities, while potential investors can discover businesses that match their interests.",
    image:
      img5,
  },
  {
    id: 3,
    icon: <FaChartLine />,
    tag: "OUR APPROACH",
    title: "Built On Transparency",
    description:
      "Our role is to facilitate connections. Every funding arrangement and investment decision is independently evaluated by the parties involved.",
    image:
      img3,
  },
];
const dashboardColumns = [
  [
    { icon: <FaArrowTrendUp />, label: "Business Growth", value: "New Possibilities", note: "Explore growth paths", tone: "lime" },
    { icon: <FaUsers />, label: "Investor Network", value: "Build Connections", note: "Meet potential investors", tone: "green" },
    { icon: <FaCoins />, label: "Funding Goals", value: "Explore Funding", note: "Share business needs", tone: "cream" },
    { icon: <FaGlobe />, label: "Market Reach", value: "Wider Visibility", note: "Discover new markets", tone: "dark" },
  ],
  [
    { icon: <FaBriefcase />, label: "Business Profile", value: "Show Your Idea", note: "Present your business", tone: "dark" },
    { icon: <FaRocket />, label: "Startup Journey", value: "Take The Next Step", note: "Move ideas forward", tone: "lime" },
    { icon: <FaHandshake />, label: "Collaboration", value: "Meaningful Talks", note: "Start conversations", tone: "green" },
    { icon: <FaChartLine />, label: "Growth Potential", value: "Explore Possibilities", note: "Every business is unique", tone: "cream" },
  ],
  [
    { icon: <FaLightbulb />, label: "Fresh Ideas", value: "Ideas Into Action", note: "Discover opportunities", tone: "green" },
    { icon: <FaBuilding />, label: "All Industries", value: "Business Discovery", note: "Explore different sectors", tone: "cream" },
    { icon: <FaUsers />, label: "Connections", value: "People & Purpose", note: "Create relationships", tone: "dark" },
    { icon: <FaArrowTrendUp />, label: "Next Chapter", value: "Future Focused", note: "Plan your next move", tone: "lime" },
  ],
  [
    { icon: <FaCoins />, label: "Funding Journey", value: "Share Requirements", note: "Start with your goals", tone: "cream" },
    { icon: <FaGlobe />, label: "New Markets", value: "Expand Horizons", note: "Explore new reach", tone: "dark" },
    { icon: <FaHandshake />, label: "Partnerships", value: "Connect & Discuss", note: "Find common ground", tone: "lime" },
    { icon: <FaBriefcase />, label: "Business Ideas", value: "Make It Visible", note: "Give your idea a space", tone: "green" },
  ],
];

function StatusColumn({ items, direction, delay = "0s" }) {
  return (
    <div className={`tw-au-status-lane ${direction}`} style={{ "--lane-delay": delay }}>
      <div className="tw-au-status-track">
        {[0, 1].map((group) => (
          <div className="tw-au-status-group" key={group} aria-hidden={group === 1}>
            {items.map((item) => (
              <div className={`tw-au-status-card tw-au-status-${item.tone}`} key={`${group}-${item.label}`}>
                <div className="tw-au-status-card-top">
                  <span className="tw-au-status-icon">{item.icon}</span>
                  <span className="tw-au-status-label">{item.label}</span>
                  <span className="tw-au-status-dot" />
                </div>
                <strong>{item.value}</strong>
                <div className="tw-au-status-card-bottom">
                  <span>{item.note}</span>
                  <span className="tw-au-status-line"><i /></span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const values = [
  {
    icon: <FaHandshake />,
    title: "Meaningful Connections",
    description:
      "We bring business owners and potential investors together to explore meaningful opportunities.",
  },
  {
    icon: <FaShieldHalved />,
    title: "Transparency",
    description:
      "We believe in clear communication, honest information and responsible business relationships.",
  },
  {
    icon: <FaLightbulb />,
    title: "Innovation",
    description:
      "We use a modern platform to make business opportunities easier to discover and explore.",
  },
  {
    icon: <FaChartLine />,
    title: "Growth Mindset",
    description:
      "We encourage collaboration and help businesses explore new possibilities.",
  },
];

const steps = [
  {
    icon: <FaBuilding />,
    title: "Share Your Business",
    description: "Share your business details and requirements.",
  },
  {
    icon: <FaMagnifyingGlass />,
    title: "Explore Opportunities",
    description: "Discover businesses and potential opportunities.",
  },
  {
    icon: <FaComments />,
    title: "Build Connections",
    description: "Start conversations with interested parties.",
  },
  {
    icon: <FaHandshake />,
    title: "Move Forward",
    description: "Evaluate opportunities and make independent decisions.",
  },
];

function AboutUs() {
  const [activeIntroCard, setActiveIntroCard] = useState(null);

  return (
    <div className="tw-about-page">

      {/* HERO */}
      <section className="tw-au-hero" id="about">
        <div className="tw-au-container">

          <div className="tw-au-hero-row">

            <Reveal direction="left">
            <div className="tw-au-hero-left">
              <span className="tw-au-eyebrow">
                <span className="tw-au-dot"></span>
                ABOUT THE BIG WHALE SHOW
              </span>

              <h1>
                Connecting Ambition
                <span>With Opportunity.</span>
              </h1>

              <p>
                We connect business owners and potential investors
                on one platform to discover possibilities, build
                relationships and explore opportunities.
              </p>

              <div className="tw-au-buttons">
                <Link to="/contact" className="tw-au-btn">
                  Let's Connect <FaArrowRight />
                </Link>

                <Link to="/how-it-works" className="tw-au-outline-btn">
                  How It Works
                </Link>
              </div>
            </div>
            </Reveal>

            <Reveal direction="right">
            <div className="tw-au-hero-right">
              <div className="tw-au-dashboard-heading">
                <span className="tw-au-dashboard-live"><i /> LIVE OPPORTUNITY FLOW</span>
                <span className="tw-au-dashboard-caption">Ideas move. Connections grow.</span>
              </div>

              <div className="tw-au-status-dashboard">
                <StatusColumn items={dashboardColumns[0]} direction="tw-au-status-up" />
                <StatusColumn items={dashboardColumns[1]} direction="tw-au-status-down" delay="-8s" />
                <StatusColumn items={dashboardColumns[2]} direction="tw-au-status-up" delay="-13s" />
                <StatusColumn items={dashboardColumns[3]} direction="tw-au-status-down" delay="-4s" />
              </div>

              <div className="tw-au-dashboard-foot">
                <span><FaShieldHalved /> Built around meaningful connections</span>
                <span className="tw-au-dashboard-spark"></span>
              </div>
            </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* INTRO */}
      
      {/* INTRO */}
     {/* INTRO */}
<section className="tw-au-intro">
  <div className="tw-au-container">

    <Reveal direction="up">
      <div className="tw-au-intro-heading">
        <span className="tw-au-section-label">WHO WE ARE</span>

        <h2>
          More Than A Platform.
          <span>A Place For Possibilities.</span>
        </h2>

        <p>
          Bringing business owners and potential investors
          closer through meaningful connections.
        </p>
      </div>
    </Reveal>

    <div className="tw-au-intro-cards">
      {introCards.map((item, index) => (
        <Reveal direction="up" delay={index * 150} key={item.id}>
          <div
            className={`tw-au-flip-card ${
              activeIntroCard === item.id ? "is-flipped" : ""
            }`}
            onClick={() =>
              setActiveIntroCard(
                activeIntroCard === item.id ? null : item.id
              )
            }
            role="button"
            tabIndex={0}
            aria-expanded={activeIntroCard === item.id}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIntroCard(
                  activeIntroCard === item.id ? null : item.id
                );
              }
            }}
          >
            <div className="tw-au-flip-inner">

              {/* FRONT SIDE */}
              <div className="tw-au-flip-front">
                <img src={item.image} alt={item.title} />

                <div className="tw-au-flip-overlay"></div>

                <div className="tw-au-flip-front-content">
                  <span className="tw-au-flip-icon">
                    {item.icon}
                  </span>

                  <span className="tw-au-flip-tag">
                    {item.tag}
                  </span>

                  <h3>{item.title}</h3>

                  <span className="tw-au-flip-hint">
                    Discover More <FaArrowRight />
                  </span>
                </div>
              </div>

              {/* BACK SIDE */}
              <div className="tw-au-flip-back">
                <span className="tw-au-flip-back-icon">
                  {item.icon}
                </span>

                <span className="tw-au-flip-back-tag">
                  {item.tag}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <span className="tw-au-flip-back-hint">
                  <FaArrowRight /> Back to front
                </span>
              </div>

            </div>
          </div>
        </Reveal>
      ))}
    </div>

  </div>
</section>


      {/* MISSION AND VISION */}
      
{/* PURPOSE */}
<section className="tw-au-purpose">
  <div className="tw-au-container">

    <Reveal direction="up">
      <div className="tw-au-heading">
        <span className="tw-au-section-label">OUR PURPOSE</span>
        <h2>
          What Drives <span>Us Forward.</span>
        </h2>
        <p>
          Our purpose is to make business connections easier
          through transparency and collaboration.
        </p>
      </div>
    </Reveal>

    <Reveal direction="zoom">
      <div className="tw-au-purpose-panel">

        {/* MISSION */}
        <div className="tw-au-purpose-item">

          <h3>Our Mission</h3>

          <p>
            To bring business owners and potential investors
            together through a platform that encourages meaningful
            communication, transparent interactions, and the
            discovery of business opportunities.
          </p>
        </div>

        {/* VISION */}
        <div className="tw-au-purpose-item">
          <h3>Our Vision</h3>

          <p>
            To create an accessible space where businesses and
            potential investors can discover each other, explore
            professional relationships, and find opportunities
            for future growth.
          </p>
        </div>

      </div>
    </Reveal>

  </div>
</section>


      {/* VALUES */}
      <section className="tw-au-values">
        <div className="tw-au-container">

          <Reveal direction="up">
          <div className="tw-au-heading">
            <span className="tw-au-section-label">OUR VALUES</span>
            <h2>What We <span>Believe In.</span></h2>
            <p>
              The principles that guide our approach to business
              connections and opportunities.
            </p>
          </div>
          </Reveal>

          <Reveal direction="up" delay={120}>
          <div className="tw-au-values-row">
            {values.map((item, index) => (
              <div className="tw-au-value-card" key={item.title}>
                <div className="tw-au-value-top">
                  <div className="tw-au-value-icon">{item.icon}</div>
                  <span>0{index + 1}</span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
          </Reveal>

        </div>
      </section>

      {/* PROCESS */}
      <section className="tw-au-process">
        <div className="tw-au-container">

          <div className="tw-au-process-row">

            <Reveal direction="left">
            <div className="tw-au-process-left">
              <span className="tw-au-section-label">OUR APPROACH</span>

              <h2>
                From Ideas
                <span>To Connections.</span>
              </h2>

              <p>
                We keep the process simple so people can share
                information, explore possibilities and start
                meaningful conversations.
              </p>

              <Link to="/how-it-works" className="tw-au-btn">
                Explore How It Works <FaArrowRight />
              </Link>
            </div>
            </Reveal>

            <Reveal direction="right">
            <div className="tw-au-process-right">
              {steps.map((step, index) => (
                <div className="tw-au-step" key={step.title}>
                  

                  <div className="tw-au-step-icon">
                    {step.icon}
                  </div>

                  <div className="tw-au-step-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>

                  <FaCheck className="tw-au-step-check" />
                </div>
              ))}
            </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="tw-au-disclaimer">
        <div className="tw-au-container">
          <Reveal direction="up">
          <div className="tw-au-disclaimer-box">
            <FaShieldHalved />
            <p>
              The Big Whale Show facilitates connections between
              businesses and potential investors. Funding, returns
              and business outcomes are not guaranteed. All parties
              should conduct independent research and due diligence.
            </p>
          </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="tw-au-cta">
        <div className="tw-au-container">

          <Reveal direction="zoom">
          <div className="tw-au-cta-box">
            <div>
              <span>LET'S START A CONVERSATION</span>

              <h2>
                Your Next Opportunity
                <br />
                Could Start Here.
              </h2>

              <p>
                Have a business idea or want to explore potential
                opportunities? Connect with our team.
              </p>
            </div>

            <Link to="/contact" className="tw-au-cta-btn">
              Contact Us <FaArrowRight />
            </Link>
          </div>
          </Reveal>

        </div>
      </section>

    </div>
  );
}

export default AboutUs;
