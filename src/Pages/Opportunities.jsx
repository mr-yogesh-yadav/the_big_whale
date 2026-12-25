
import { Link } from "react-router-dom";

import {
  FaArrowRight,
  FaBuilding,
  FaHandshake,
  FaChartLine,
  FaLightbulb,
  FaUsers,
  FaBullseye,
  FaMagnifyingGlass,
  FaCheck,
} from "react-icons/fa6";
import img1 from "../assets/img1.webp";
import img2 from "../assets/img2.webp";
import img3 from "../assets/services01.webp";
import img4 from "../assets/services02.webp";
import Reveal from "../Components/Reveal";

import "./Opportunities.css";

const opportunities = [
  {
    id: 1,
    number: "01",
    icon: <FaBuilding />,
    label: "FOR BUSINESS OWNERS",
    title: "Business Funding Connections",
    description:
      "Explore opportunities to connect with potential investors who may be interested in your business, ideas, and growth plans.",
    features: [
      "Present your business idea",
      "Share your funding requirements",
      "Connect with potential investors",
    ],
    link: "/contact",
    button: "Explore Funding",
  },
  {
    id: 2,
    number: "02",
    icon: <FaChartLine />,
    label: "FOR POTENTIAL INVESTORS",
    title: "Discover Business Opportunities",
    description:
      "Explore businesses, understand their goals, and discover potential opportunities that align with your interests.",
    features: [
      "Discover different businesses",
      "Explore business proposals",
      "Connect with business owners",
    ],
    link: "/about-us",
    button: "Know About Us",
  },
  {
    id: 3,
    number: "03",
    icon: <FaLightbulb />,
    label: "FOR GROWING BUSINESSES",
    title: "Business Visibility",
    description:
      "Give your business an opportunity to present its vision, showcase its ideas, and build meaningful professional connections.",
    features: [
      "Present your business vision",
      "Showcase your business goals",
      "Build meaningful connections",
    ],
    link: "/contact",
    button: "Get Started",
  },
];

const benefits = [
  {
    icon: <FaHandshake />,
    title: "Meaningful Connections",
    description:
      "Create opportunities for business owners and potential investors to connect.",
  },
  {
    icon: <FaUsers />,
    title: "Open Discovery",
    description:
      "Explore businesses and professional interests across different industries.",
  },
  {
    icon: <FaBullseye />,
    title: "Clear Communication",
    description:
      "Encourage transparent conversations about business goals and expectations.",
  },
];

function Opportunities() {
  return (
    <div className="tw-opportunities-page">

      {/* HERO */}
     
{/* HERO */}
<section className="tw-opp-hero">
  <div className="tw-opp-container">

    {/* LEFT CONTENT */}
    <Reveal direction="up">
      <div className="tw-opp-hero-content">

        <span className="tw-opp-eyebrow">
          <span></span>
          THE BIG WHALE SHOW
        </span>

        <h1>
          Where Businesses Meet
          <span>New Possibilities.</span>
        </h1>

        <p>
          Every business begins with an idea, a vision, and the
          ambition to grow. But moving forward often requires
          the right connections and opportunities.
        </p>

        <p>
          The Big Whale Show is a platform designed to bring
          business owners and potential investors closer,
          creating space to discover businesses and explore
          possible funding connections.
        </p>

        <p>
          Whether you are presenting your business or exploring
          new ventures, our goal is to make meaningful business
          connections easier to discover.
        </p>

        <div className="tw-opp-hero-buttons">
          <Link to="/contact" className="tw-opp-primary-btn">
            Explore Opportunities
            <FaArrowRight />
          </Link>

          <Link to="/about-us" className="tw-opp-secondary-btn">
            Discover Our Story
          </Link>
        </div>

        <div className="tw-opp-hero-note">
          <FaCheck />
          Connecting ideas, businesses, and potential investors.
        </div>

      </div>
    </Reveal>

    {/* RIGHT ANIMATED IMAGE CARDS */}
    <Reveal direction="zoom">
     
<div className="tw-opp-cube-area">
  <div className="tw-opp-cube">

    
<div className="tw-opp-motion">
  <div className="tw-opp-motion-card card-one">
    <img src={img1} alt="Video Editing" />
  </div>

  <div className="tw-opp-motion-card card-two">
    <img src={img2} alt="Government Courses" />
  </div>

  <div className="tw-opp-motion-card card-three">
    <img src={img3} alt="Data Analytics" />
  </div>

  <div className="tw-opp-motion-card card-four">
    <img src={img4} alt="Programming" />
  </div>
</div>


  </div>
</div>

    </Reveal>

  </div>
</section>


      {/* OPPORTUNITY CARDS */}
      <section className="tw-opp-types">
        <div className="tw-opp-container">

          <Reveal direction="up">
            <div className="tw-opp-section-heading">
              <span className="tw-opp-section-label">
                WHAT YOU CAN EXPLORE
              </span>

              <h2>
                Opportunities For
                <span>Every Ambition.</span>
              </h2>

              <p>
                Whether you are building a business or exploring
                potential investments, discover ways to connect.
              </p>
            </div>
          </Reveal>

          <div className="tw-opp-cards">

            {opportunities.map((item, index) => (
              <Reveal
                direction="up"
                delay={index * 120}
                key={item.id}
              >
                <div className="tw-opp-card">

                  <div className="tw-opp-card-top">
                    <span className="tw-opp-card-number">
                      {item.number}
                    </span>

                    <div className="tw-opp-card-icon">
                      {item.icon}
                    </div>
                  </div>

                  <span className="tw-opp-card-label">
                    {item.label}
                  </span>

                  <h3>{item.title}</h3>

                  <p className="tw-opp-card-description">
                    {item.description}
                  </p>

                  <div className="tw-opp-card-divider"></div>

                  <ul>
                    {item.features.map((feature, i) => (
                      <li key={i}>
                        <span><FaCheck /></span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link to={item.link} className="tw-opp-card-link">
                    {item.button}
                    <FaArrowRight />
                  </Link>

                </div>
              </Reveal>
            ))}

          </div>

        </div>
      </section>

      {/* WHY CONNECT */}
      <section className="tw-opp-benefits">
        <div className="tw-opp-container">

          <Reveal direction="up">
            <div className="tw-opp-section-heading">
              <span className="tw-opp-section-label">
                WHY THE BIG WHALE SHOW
              </span>

              <h2>
                Connections That
                <span>Create Possibilities.</span>
              </h2>

              <p>
                We focus on making business discovery and
                professional connections more accessible.
              </p>
            </div>
          </Reveal>

          <div className="tw-opp-benefit-row">

            {benefits.map((item, index) => (
              <Reveal direction="up" delay={index * 120} key={index}>
                <div className="tw-opp-benefit-card">

                  <div className="tw-opp-benefit-icon">
                    {item.icon}
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </div>
              </Reveal>
            ))}

          </div>

        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="tw-opp-disclaimer">
        <div className="tw-opp-container">

          <div className="tw-opp-disclaimer-inner">
            <div>
              <span>IMPORTANT INFORMATION</span>

              <h3>Transparency Comes First.</h3>

              <p>
                The Big Whale Show facilitates connections between
                business owners and potential investors. We do not
                guarantee funding, investment, returns, or business
                outcomes. All investment decisions and arrangements
                are independently evaluated by the parties involved.
              </p>
            </div>

            <FaHandshake className="tw-opp-disclaimer-icon" />
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="tw-opp-cta">
        <div className="tw-opp-container">

          <Reveal direction="up">
            <div className="tw-opp-cta-inner">

              <span>YOUR NEXT CONNECTION STARTS HERE</span>

              <h2>
                Every Big Idea
                <br />
                Deserves An Opportunity.
              </h2>

              <p>
                Take the first step towards discovering meaningful
                business connections.
              </p>

              <Link to="/contact" className="tw-opp-primary-btn">
                Get Started
                <FaArrowRight />
              </Link>

            </div>
          </Reveal>

        </div>
      </section>

    </div>
  );
}

export default Opportunities;
