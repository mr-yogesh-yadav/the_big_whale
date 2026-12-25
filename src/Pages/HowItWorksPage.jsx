import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheck,
  FaRegFileAlt,
  FaSearch,
  FaHandshake,
  FaChartLine,
  FaBuilding,
  FaUserTie,
  FaComments,
  FaShieldAlt,
  FaLightbulb,
} from "react-icons/fa";

import Reveal from "../Components/Reveal";
import "./HowItWorksPage.css";

const businessSteps = [
  {
    number: "01",
    icon: <FaRegFileAlt />,
    title: "Submit Your Business Profile",
    description:
      "Share your business details, goals, funding requirements and vision with us.",
  },
  {
    number: "02",
    icon: <FaSearch />,
    title: "Explore Opportunities",
    description:
      "Your business profile can be presented to potential investors whose interests may align with your requirements.",
  },
  {
    number: "03",
    icon: <FaComments />,
    title: "Connect With Investors",
    description:
      "Get an opportunity to discuss your business plans and funding requirements directly with interested investors.",
  },
  {
    number: "04",
    icon: <FaHandshake />,
    title: "Move Towards Partnership",
    description:
      "Discuss terms, evaluate possibilities and decide whether a partnership is right for both parties.",
  },
];

const investorSteps = [
  {
    number: "01",
    icon: <FaUserTie />,
    title: "Get Started",
    description:
      "Tell us about your investment interests, preferences and the business categories you want to explore.",
  },
  {
    number: "02",
    icon: <FaBuilding />,
    title: "Discover Businesses",
    description:
      "Explore business profiles, ideas and funding opportunities across different industries.",
  },
  {
    number: "03",
    icon: <FaComments />,
    title: "Connect With Owners",
    description:
      "Connect with business owners to understand their vision, plans and funding requirements.",
  },
  {
    number: "04",
    icon: <FaChartLine />,
    title: "Evaluate & Decide",
    description:
      "Review the available information, conduct your own due diligence and make an independent decision.",
  },
];

function HowItWorksPage() {
  return (
    <main className="tw-how-page">
      {/* HERO */}
      <section className="tw-how-hero">
        <div className="tw-how-hero-glow"></div>

        <div className="tw-how-container">
          <Reveal direction="up">
            <span className="tw-how-eyebrow">
              <span></span>
              SIMPLE. TRANSPARENT. CONNECTED.
            </span>

            <h1>
              Turning Business Ideas
              <br />
              Into <span>Meaningful Connections.</span>
            </h1>
            <div className="tw-how-hero-subheading">
              <p>
                Discover how The Big Whale Show connects ambitious business
                owners with potential investors through a simple and transparent
                process.
              </p>
            </div>
            <div className="tw-how-hero-buttons">
              <Link to="/opportunities" className="tw-how-btn primary">
                Explore Opportunities <FaArrowRight />
              </Link>

              <a href="#how-process" className="tw-how-btn secondary">
                See How It Works
              </a>
            </div>
          </Reveal>

          <Reveal direction="up" delay={150}>
            <div className="tw-how-hero-stats">
              <div>
                <FaBuilding />
                <span>Business Owners</span>
              </div>

              <div className="tw-how-stat-line"></div>

              <div>
                <FaUserTie />
                <span>Potential Investors</span>
              </div>

              <div className="tw-how-stat-line"></div>

              <div>
                <FaHandshake />
                <span>Meaningful Connections</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROCESS INTRO */}
      <section className="tw-how-intro" id="how-process">
        <div className="tw-how-container">
          <Reveal direction="up">
            <span className="tw-how-label">OUR PROCESS</span>

            <h2>
              Two Paths. One <span>Opportunity.</span>
            </h2>

            <p>
              Whether you are building a business or exploring investment
              opportunities, getting started is simple.
            </p>
          </Reveal>
        </div>
      </section>

      {/* BUSINESS OWNER PROCESS */}
      <section className="tw-how-journey">
        <div className="tw-how-container">
          <Reveal direction="up">
            <div className="tw-how-journey-heading">

              <div>
                <span className="tw-how-label">FOR ENTREPRENEURS</span>
                <h2>Business Owners</h2>
                <p>
                  Take your business vision forward by connecting with potential
                  investors.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="tw-how-steps">
            {businessSteps.map((step, index) => (
              <Reveal direction="up" delay={index * 100} key={step.number}>
                <div className="tw-how-step-card">
                  <div className="tw-how-step-top">
                    <span>{step.number}</span>
                    <div className="tw-how-step-icon">{step.icon}</div>
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>

                  <div className="tw-how-step-bottom">
                    <span>STEP {step.number}</span>
                    <FaArrowRight />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INVESTOR PROCESS */}
      <section className="tw-how-journey investor">
        <div className="tw-how-container">
          <Reveal direction="up">
            <div className="tw-how-journey-heading">
              <div>
                <span className="tw-how-label">FOR INVESTORS</span>
                <h2>Potential Investors</h2>
                <p>
                  Discover businesses, understand their vision and explore
                  potential partnerships.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="tw-how-steps">
            {investorSteps.map((step, index) => (
              <Reveal direction="up" delay={index * 100} key={step.number}>
                <div className="tw-how-step-card">
                  <div className="tw-how-step-top">
                    <span>{step.number}</span>
                    <div className="tw-how-step-icon">{step.icon}</div>
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>

                  <div className="tw-how-step-bottom">
                    <span>STEP {step.number}</span>
                    <FaArrowRight />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="tw-how-why">
        <div className="tw-how-container">
          <Reveal direction="up">
            <div className="tw-how-why-content">
              <div className="tw-how-why-left">
                <span className="tw-how-label">WHY THE BIG WHALE SHOW</span>

                <h2>
                  Built Around
                  <br />
                  <span>Better Connections.</span>
                </h2>

                <p>
                  We aim to make discovering and connecting with potential
                  business partners a more accessible and straightforward
                  experience.
                </p>
              </div>

              <div className="tw-how-why-points">
                <div>
                  <span>
                    <FaCheck />
                  </span>
                  <div>
                    <h3>Simple Process</h3>
                    <p>
                      A clear journey from getting started to making
                      connections.
                    </p>
                  </div>
                </div>

                <div>
                  <span>
                    <FaShieldAlt />
                  </span>
                  <div>
                    <h3>Informed Discussions</h3>
                    <p>
                      Encouraging transparent communication between both
                      parties.
                    </p>
                  </div>
                </div>

                <div>
                  <span>
                    <FaLightbulb />
                  </span>
                  <div>
                    <h3>Multiple Possibilities</h3>
                    <p>
                      Explore businesses and potential opportunities across
                      industries.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="tw-how-cta">
        <div className="tw-how-container">
          <Reveal direction="up">
            <span className="tw-how-label">YOUR NEXT STEP STARTS HERE</span>

            <h2>
              Ready to Make Your
              <br />
              <span>Next Connection?</span>
            </h2>

            <p>
              Start exploring opportunities and discover where the right
              business connection can take you.
            </p>

            <div className="tw-how-hero-buttons">
              <Link to="/opportunities" className="tw-how-btn primary">
                Get Started <FaArrowRight />
              </Link>

              <Link to="/contact" className="tw-how-btn secondary">
                Contact Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

export default HowItWorksPage;
