import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaEnvelope,
  FaPhone,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa6";
import logo from "../assets/logo.webp";
import Reveal from "./Reveal";
import "./Footer.css";

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/opportunities" },
  { label: "How It Works", to: "/how-it-works" },
  { label: "Contact", to: "/contact" },
];

const EXPLORE_LINKS = [
  { label: "Business Enquiry", to: "/contact" },
  { label: "Investor Enquiry", to: "/contact" },
  { label: "Funding Connections", to: "/opportunities" },
  { label: "Our Process", to: "/how-it-works" },
];

const SOCIAL_LINKS = [
  {
    label: "Youtube",
    icon: FaYoutube,
    to: "https://www.youtube.com/@thebigwhaleshow",
  },
  {
    label: "Instagram",
    icon: FaInstagram,
    to: "https://www.instagram.com/the_big_whale/",
  },
  {
    label: "Facebook",
    icon: FaFacebookF,
    to: "https://www.facebook.com/people/Bigwhaleshow/61596413991498/",
  },
];

const BUSINESS_EMAIL = "your-email@example.com";
const BUSINESS_PHONE = "+918854019962";

function Footer() {
  const footerRef = useRef(null);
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
        const el = footerRef.current;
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
    <footer
      className="tw-footer"
      ref={footerRef}
      style={{ "--foot-p": parallax.toFixed(4) }}
    >
      <div className="tw-footer-orb tw-footer-orb-blue" />
      <div className="tw-footer-orb tw-footer-orb-gold" />

      <div className="tw-footer-container">
        <div className="tw-footer-top">
          <Reveal direction="left" distance={34} duration={800}>
            <div className="tw-footer-brand">
              <Link to="/" className="tw-footer-logo">
                <img src={logo} alt="The Big Whale Show" />
              </Link>

              <p className="tw-footer-description">
                Connecting business owners with potential investors to explore
                meaningful opportunities and build valuable business
                relationships.
              </p>

              <Link to="/contact" className="tw-footer-cta">
                <span>Let's Connect</span>
                <FaArrowRight />
              </Link>
            </div>
          </Reveal>

          <Reveal direction="up" distance={28} duration={760} delay={90}>
            <div className="tw-footer-column">
              <h3>Quick Links</h3>
              <ul>
                {QUICK_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link to={item.to}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal direction="up" distance={28} duration={760} delay={170}>
            <div className="tw-footer-column">
              <h3>Explore</h3>
              <ul>
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link to={item.to}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal direction="right" distance={32} duration={800} delay={240}>
            <div className="tw-footer-column tw-footer-contact">
              <h3>Contact Us</h3>

              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="tw-footer-contact-item"
              >
                <span className="tw-footer-contact-icon">
                  <FaEnvelope />
                </span>
                <span>{BUSINESS_EMAIL}</span>
              </a>

              <a
                href={`tel:${BUSINESS_PHONE}`}
                className="tw-footer-contact-item"
              >
                <span className="tw-footer-contact-icon">
                  <FaPhone />
                </span>
                <span>{BUSINESS_PHONE}</span>
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal direction="up" distance={22} duration={750}>
          <div className="tw-footer-bottom">
            <p className="tw-footer-copyright">
              © {new Date().getFullYear()} The Big Whale Show. All Rights
              Reserved.
            </p>

            <div className="tw-footer-socials">
              {SOCIAL_LINKS.map(({ label, icon: Icon, to }) => (
                <Link key={label} to={to} aria-label={label} target="blank">
                  <Icon />
                </Link>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal direction="up" distance={18} duration={750} delay={100}>
          <div className="tw-footer-disclaimer">
            The Big Whale Show facilitates connections between businesses and
            potential investors. Funding and investment outcomes are not
            guaranteed. All parties should conduct their own due diligence and
            make independent decisions.
          </div>
        </Reveal>
      </div>
    </footer>
  );
}

export default Footer;