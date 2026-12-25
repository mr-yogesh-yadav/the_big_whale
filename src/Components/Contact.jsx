import { useEffect, useRef, useState } from "react";
import {
  FaEnvelope,
  FaLocationDot,
  FaPhone,
  FaArrowRight,
  FaCircleCheck,
} from "react-icons/fa6";
import Reveal from "./Reveal";
import "./Contact.css";

const CONTACT_DETAILS = [
  {
    icon: FaEnvelope,
    label: "Email Address",
    value: "Add your business email",
  },
  {
    icon: FaPhone,
    label: "Phone Number",
    value: "Add your business phone",
  },
  {
    icon: FaLocationDot,
    label: "Our Location",
    value: "Jaipur, Rajasthan, India",
  },
];

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [parallax, setParallax] = useState(0);
  const sectionRef = useRef(null);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  return (
    <section
      className="tw-contact"
      id="contact"
      ref={sectionRef}
      style={{ "--contact-p": parallax.toFixed(4) }}
    >
      <div className="tw-contact-orb tw-contact-orb-blue" />
      <div className="tw-contact-orb tw-contact-orb-gold" />

      <div className="tw-contact-container">
        <div className="tw-contact-heading">
          <Reveal direction="down" distance={24} duration={700}>
            <span className="tw-contact-tag">GET IN TOUCH</span>
          </Reveal>

          <Reveal direction="skew" distance={36} duration={850} delay={90}>
            <h2>
              Let's Start A <span>Conversation.</span>
            </h2>
          </Reveal>

          <Reveal direction="up" distance={26} duration={800} delay={170}>
            <p>
              Have a business idea, funding requirement, or interest in exploring
              opportunities? Get in touch with our team.
            </p>
          </Reveal>
        </div>

        <div className="tw-contact-grid">
          {/* Contact Information */}
          <Reveal
            direction="left"
            distance={42}
            duration={860}
            className="tw-contact-col"
          >
            <div className="tw-contact-info">
              <span className="tw-contact-info-tag">CONTACT INFORMATION</span>

              <h3>
                We're Here To
                <span> Connect.</span>
              </h3>

              <p className="tw-contact-info-text">
                Share your enquiry with us. Our team can help you understand how
                the platform works and explore the next steps.
              </p>

              <div className="tw-contact-details">
                {CONTACT_DETAILS.map(({ icon: Icon, label, value }) => (
                  <div className="tw-contact-detail" key={label}>
                    <div className="tw-contact-icon">
                      <Icon />
                    </div>

                    <div>
                      <span>{label}</span>
                      <p>{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="tw-contact-bottom">
                <div className="tw-contact-bottom-icon">
                  <FaCircleCheck />
                </div>

                <p>
                  Let's explore meaningful business connections together.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal
            direction="right"
            distance={42}
            duration={860}
            delay={110}
            className="tw-contact-col"
          >
            <div className="tw-contact-form-wrapper">
              <div className="tw-contact-form-heading">
                <h3>Send Us An Enquiry</h3>
                <p>Fill in your details and share your message.</p>
              </div>

              <form className="tw-contact-form" onSubmit={handleSubmit}>
                <div className="tw-contact-form-row">
                  <div className="tw-contact-field">
                    <label>Full Name</label>
                    <input
                      type="text"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="tw-contact-field">
                    <label>Email Address</label>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="tw-contact-form-row">
                  <div className="tw-contact-field">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      placeholder="Enter 10-digit number"
                      pattern="[0-9]{10}"
                      maxLength="10"
                      required
                    />
                  </div>

                  <div className="tw-contact-field">
                    <label>Enquiry Type</label>
                    <select required defaultValue="">
                      <option value="" disabled>
                        Select enquiry type
                      </option>
                      <option value="business">Business Funding</option>
                      <option value="investor">Investor Enquiry</option>
                      <option value="partnership">Partnership</option>
                      <option value="general">General Enquiry</option>
                    </select>
                  </div>
                </div>

                <div className="tw-contact-field">
                  <label>Your Message</label>
                  <textarea
                    rows="5"
                    placeholder="Tell us how we can help..."
                    required
                  />
                </div>

                <button type="submit" className="tw-contact-submit">
                  <span>Send Enquiry</span>
                  <FaArrowRight />
                </button>

                {submitted && (
                  <div className="tw-contact-success">
                    <FaCircleCheck />
                    <span>
                      Enquiry demo submitted. Connect a backend to receive and
                      store real enquiries.
                    </span>
                  </div>
                )}

                <p className="tw-contact-form-note">
                  Your information should be handled securely and used only to
                  respond to your enquiry.
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;