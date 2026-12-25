
import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";

import {
  FaArrowRight,
  FaEnvelope,
  FaPhone,
  FaClock,
  FaCheck,
  FaPlus,
  FaMinus,
  FaBriefcase,
  FaChartLine,
  FaHandshake,
  FaLightbulb,
  FaShieldHalved,
  FaGlobe,
  FaPaperPlane,
  FaCircleCheck,
} from "react-icons/fa6";

import "./Contact.css";

// EmailJS credentials
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  enquiryType: "",
  subject: "",
  message: "",
};

const contactDetails = [
  {
    icon: <FaEnvelope />,
    label: "EMAIL ADDRESS",
    value: "Your email address",
    detail: "For business enquiries",
  },
  {
    icon: <FaPhone />,
    label: "PHONE NUMBER",
    value: "Your phone number",
    detail: "Connect with our team",
  },
  {
    icon: <FaClock />,
    label: "WORKING HOURS",
    value: "Monday – Saturday",
    detail: "Working hours may vary",
  },
];

const faqData = [
  {
    question: "What is The Big Whale Show?",
    answer:
      "The Big Whale Show is a platform designed to connect businesses, entrepreneurs and potential investors. It helps businesses present their ideas and funding requirements to the right audience.",
  },
  {
    question: "Who can submit a business enquiry?",
    answer:
      "Business owners, founders, entrepreneurs and teams looking for funding or strategic opportunities can submit an enquiry through our contact form.",
  },
  {
    question: "How can investors connect with businesses?",
    answer:
      "Potential investors can contact our team and share their investment interests. Our team can understand their preferences and help explore relevant opportunities.",
  },
  {
    question: "Does submitting an enquiry guarantee funding?",
    answer:
      "No. Submitting an enquiry does not guarantee funding, investment, approval or a business partnership. Every opportunity requires its own evaluation and due diligence.",
  },
  {
    question: "How long does it take to receive a response?",
    answer:
      "Response time may vary depending on the nature and details of your enquiry. Our team will review the information and respond when possible.",
  },
  {
    question: "What information should I include in my enquiry?",
    answer:
      "Share your name, contact details, enquiry type and a clear description of what you need. Business owners can also mention their business stage and funding requirements.",
  },
];

function FaqItem({ number, question, answer, open, onClick }) {
  return (
    <div className={`tw-faq-item ${open ? "active" : ""}`}>
      <button
        type="button"
        className="tw-faq-question"
        onClick={onClick}
        aria-expanded={open}
      >
        <span className="tw-faq-number">
          {String(number).padStart(2, "0")}
        </span>

        <span className="tw-faq-question-text">{question}</span>

        <span className="tw-faq-toggle">
          {open ? <FaMinus /> : <FaPlus />}
        </span>
      </button>

      <div className={`tw-faq-answer ${open ? "open" : ""}`}>
        <div className="tw-faq-answer-inner">
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
}

function ContactPage() {
  const [activeFaq, setActiveFaq] = useState(0);
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // Success message automatically disappears after 15 seconds
  useEffect(() => {
    if (!submitted) return;

    const timer = setTimeout(() => {
      setSubmitted(false);
      setFormData(initialFormData);
      setErrors({});
      setSubmitError("");
    }, 15000);

    return () => clearTimeout(timer);
  }, [submitted]);

  const validateEmail = (email) => {
    const emailRegex =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    return emailRegex.test(email.trim());
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your full name.";
    } else if (
      !/^[A-Za-z]+(?: [A-Za-z]+)*$/.test(formData.name.trim())
    ) {
      newErrors.name = "Name should contain only alphabets.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (formData.phone && !/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Mobile number must be exactly 10 digits.";
    }

    if (!formData.enquiryType) {
      newErrors.enquiryType = "Please select an enquiry type.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    let updatedValue = value;

    if (name === "name") {
      updatedValue = value
        .replace(/[^a-zA-Z\s]/g, "")
        .replace(/\s{2,}/g, " ");
    }

    if (name === "phone") {
      updatedValue = value.replace(/\D/g, "").slice(0, 10);
    }

    setFormData((previous) => ({
      ...previous,
      [name]: updatedValue,
    }));

    setSubmitError("");

    setErrors((previous) => {
      const updatedErrors = { ...previous };

      if (name === "name") {
        if (!updatedValue.trim()) {
          updatedErrors.name = "Please enter your full name.";
        } else if (
          !/^[A-Za-z]+(?: [A-Za-z]+)*$/.test(updatedValue.trim())
        ) {
          updatedErrors.name = "Name should contain only alphabets.";
        } else {
          delete updatedErrors.name;
        }
      }

      if (name === "email") {
        if (!updatedValue.trim()) {
          updatedErrors.email = "Please enter your email address.";
        } else if (!validateEmail(updatedValue)) {
          updatedErrors.email = "Please enter a valid email address.";
        } else {
          delete updatedErrors.email;
        }
      }

      if (name === "phone") {
        if (updatedValue && updatedValue.length !== 10) {
          updatedErrors.phone = "Mobile number must be exactly 10 digits.";
        } else {
          delete updatedErrors.phone;
        }
      }

      if (name === "enquiryType") {
        if (!updatedValue) {
          updatedErrors.enquiryType = "Please select an enquiry type.";
        } else {
          delete updatedErrors.enquiryType;
        }
      }

      if (name === "subject") {
        if (!updatedValue.trim()) {
          updatedErrors.subject = "Please enter a subject.";
        } else {
          delete updatedErrors.subject;
        }
      }

      if (name === "message") {
        if (!updatedValue.trim()) {
          updatedErrors.message = "Please enter your message.";
        } else {
          delete updatedErrors.message;
        }
      }

      return updatedErrors;
    });
  };

  // EMAILJS FORM SUBMISSION
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (sending) return;

    if (!validateForm()) return;

    setSending(true);
    setSubmitError("");

    try {
      const templateParams = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone || "Not provided",
        enquiryType: formData.enquiryType,
        subject: formData.subject,
        message: formData.message,
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      setErrors({});
      setSubmitted(true);
    } catch (error) {
      console.error("EmailJS Error:", error);
      setSubmitError(
        "Unable to send your message. Please try again."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="tw-contact-page">

      {/* HERO */}

      <section className="tw-contact-hero">
        <div className="tw-contact-hero-grid"></div>
        <div className="tw-contact-glow glow-one"></div>
        <div className="tw-contact-glow glow-two"></div>

        <div className="tw-contact-container">
          <div className="tw-contact-hero-layout">

            <div className="tw-contact-hero-content">
              <span className="tw-contact-eyebrow">
                <span className="tw-live-dot"></span>
                LET'S START A CONVERSATION
              </span>

              <h1>
                Great things begin
                <br />
                with a <span>conversation.</span>
              </h1>

              <p>
                Have a business idea, investment interest or a question
                about our platform? Let's connect and explore what we
                can build together.
              </p>

              <div className="tw-contact-hero-buttons">
                <a href="#contact-form" className="tw-contact-btn primary">
                  Send an Enquiry <FaArrowRight />
                </a>

                <a href="#contact-faq" className="tw-contact-btn secondary">
                  Explore FAQs
                </a>
              </div>

              <div className="tw-contact-trust">
                <span><FaShieldHalved /></span>
                Clear communication. Meaningful connections.
              </div>
            </div>

            <div className="tw-contact-hero-visual">
              <div className="tw-contact-orbit orbit-one"></div>
              <div className="tw-contact-orbit orbit-two"></div>

              <div className="tw-contact-visual-card">
                <div className="tw-visual-top">
                  <strong>THE BIG WHALE SHOW</strong>
                  <span><i></i> CONNECT</span>
                </div>

                <div className="tw-visual-main-icon">
                  <FaHandshake />
                </div>

                <span className="tw-visual-caption">
                  CONNECTION IS THE BEGINNING
                </span>

                <h2>
                  Ideas meet
                  <br />
                  <span>opportunity.</span>
                </h2>

                <div className="tw-visual-divider"></div>

                <div className="tw-visual-bottom">
                  <span>Business</span>
                  <span>Investors</span>
                  <span>Growth</span>
                </div>
              </div>

              <div className="tw-float-card float-top">
                <span><FaLightbulb /></span>
                <div>
                  <strong>New Ideas</strong>
                  <small>Start here</small>
                </div>
              </div>

              <div className="tw-float-card float-bottom">
                <span><FaChartLine /></span>
                <div>
                  <strong>New Possibilities</strong>
                  <small>Move forward</small>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT DETAILS */}

      <section className="tw-contact-info-section">
        <div className="tw-contact-container">

          <div className="tw-contact-heading">
            <span className="tw-contact-label">GET IN TOUCH</span>

            <h2>
              We'd love to <span>hear from you.</span>
            </h2>

            <p>
              Choose the best way to reach us. We're here to understand
              your enquiry and help you take the next step.
            </p>
          </div>

          <div className="tw-contact-info-grid">
            {contactDetails.map((item, index) => (
              <div
                className="tw-contact-info-card"
                key={item.label}
                style={{ "--card-index": index }}
              >
                <div className="tw-info-icon">{item.icon}</div>
                <span className="tw-info-label">{item.label}</span>
                <h3>{item.value}</h3>
                <p>{item.detail}</p>
                <div className="tw-info-decoration"></div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CONTACT FORM */}

      <section className="tw-contact-form-section" id="contact-form">
        <div className="tw-contact-container">

          <div className="tw-contact-form-layout">

            <div className="tw-contact-form-intro">
              <span className="tw-contact-label">LET'S TALK BUSINESS</span>

              <h2>
                Tell us what
                <br />
                you're <span>looking for.</span>
              </h2>

              <p>
                Every meaningful connection starts with a simple
                conversation. Share a few details and tell us how we
                can help.
              </p>

              <div className="tw-contact-benefits">
                <div><FaCheck /> Business enquiries</div>
                <div><FaCheck /> Investor connections</div>
                <div><FaCheck /> General questions</div>
              </div>

              <div className="tw-contact-note">
                <span><FaPaperPlane /></span>
                <div>
                  <strong>A little detail goes a long way.</strong>
                  <p>
                    Tell us about your goals so we can better understand
                    your enquiry.
                  </p>
                </div>
              </div>
            </div>

            <div className="tw-contact-form-card">

              <div className="tw-form-heading">
                <div>
                  <span>CONTACT FORM</span>
                  <h3>Send us a message</h3>
                </div>
                <div className="tw-form-heading-icon">
                  <FaPaperPlane />
                </div>
              </div>

              {submitted ? (
                /* SUCCESS MESSAGE - FORM KI JAGAH */
                <div className="tw-form-success-screen" role="status">
                  <div className="tw-success-icon">
                    <FaCircleCheck />
                  </div>

                  <span className="tw-success-label">
                    MESSAGE SENT SUCCESSFULLY
                  </span>

                  <h3>Congratulations!</h3>

                  <p>
                    Thank you for reaching out to The Big Whale Show.
                    Your message has been successfully submitted.
                    Our team will review your enquiry and get in touch
                    with you when possible.
                  </p>

                  <div className="tw-success-timer">
                    <span></span>
                    Your form will be available again shortly.
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="tw-contact-form"
                  noValidate
                >

                  <div className="tw-form-row">

                    <div className="tw-form-field">
                      <label htmlFor="tw-name">Full Name *</label>

                      <input
                        id="tw-name"
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        autoComplete="name"
                      />

                      {errors.name && (
                        <span className="tw-field-error">
                          {errors.name}
                        </span>
                      )}
                    </div>

                    <div className="tw-form-field">
                      <label htmlFor="tw-email">Email Address *</label>

                      <input
                        id="tw-email"
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                      />

                      {errors.email && (
                        <span className="tw-field-error">
                          {errors.email}
                        </span>
                      )}
                    </div>

                  </div>

                  <div className="tw-form-row">

                    <div className="tw-form-field">
                      <label htmlFor="tw-phone">Phone Number</label>

                      <input
                        id="tw-phone"
                        type="tel"
                        name="phone"
                        placeholder="Enter your 10 digit number"
                        value={formData.phone}
                        onChange={handleChange}
                        inputMode="numeric"
                        maxLength={10}
                        autoComplete="tel"
                      />

                      {errors.phone && (
                        <span className="tw-field-error">
                          {errors.phone}
                        </span>
                      )}
                    </div>

                    <div className="tw-form-field">
                      <label htmlFor="tw-type">Enquiry Type *</label>

                      <select
                        id="tw-type"
                        name="enquiryType"
                        value={formData.enquiryType}
                        onChange={handleChange}
                      >
                        <option value="">Select enquiry type</option>
                        <option value="Business Owner">Business Owner</option>
                        <option value="Investor">Investor</option>
                        <option value="Partnership">Partnership</option>
                        <option value="General Enquiry">General Enquiry</option>
                      </select>

                      {errors.enquiryType && (
                        <span className="tw-field-error">
                          {errors.enquiryType}
                        </span>
                      )}
                    </div>

                  </div>

                  <div className="tw-form-field">
                    <label htmlFor="tw-subject">Subject *</label>

                    <input
                      id="tw-subject"
                      type="text"
                      name="subject"
                      placeholder="What is your enquiry about?"
                      value={formData.subject}
                      onChange={handleChange}
                    />

                    {errors.subject && (
                      <span className="tw-field-error">
                        {errors.subject}
                      </span>
                    )}
                  </div>

                  <div className="tw-form-field">
                    <label htmlFor="tw-message">Your Message *</label>

                    <textarea
                      id="tw-message"
                      name="message"
                      rows="5"
                      placeholder="Tell us about your enquiry..."
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>

                    {errors.message && (
                      <span className="tw-field-error">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  {submitError && (
                    <p className="tw-email-error" role="alert">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="tw-contact-submit"
                    disabled={sending}
                  >
                    {sending ? (
                      <>
                        Sending...
                        <span className="tw-submit-spinner"></span>
                      </>
                    ) : (
                      <>
                        Send Message <FaArrowRight />
                      </>
                    )}
                  </button>

                  <p className="tw-form-note">
                    <FaShieldHalved />
                    Your information should only include details relevant
                    to your enquiry.
                  </p>

                </form>
              )}

            </div>

          </div>
        </div>
      </section>

      {/* FAQ */}

      <section className="tw-contact-faq-section" id="contact-faq">
        <div className="tw-contact-container">

          <div className="tw-contact-faq-heading">
            <span className="tw-contact-label">
              FREQUENTLY ASKED QUESTIONS
            </span>

            <h2>
              Got Questions?
              <span> We've Got Answers.</span>
            </h2>

            <p>
              Find answers to common questions about our platform,
              business opportunities and investor connections.
            </p>
          </div>

          <div className="tw-contact-faq-layout">

            <div className="tw-contact-faq-sidebar">
              <div className="tw-faq-help-icon">?</div>

              <span>NEED MORE CLARITY?</span>

              <h3>We're here to help.</h3>

              <p>
                Can't find the answer you're looking for?
                Send us your question and our team will be happy
                to understand your enquiry.
              </p>

              <a href="#contact-form">
                Contact Our Team <FaArrowRight />
              </a>
            </div>

            <div className="tw-contact-faq-list">
              {faqData.map((faq, index) => (
                <FaqItem
                  key={index}
                  number={index + 1}
                  question={faq.question}
                  answer={faq.answer}
                  open={activeFaq === index}
                  onClick={() =>
                    setActiveFaq(activeFaq === index ? -1 : index)
                  }
                />
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* AUDIENCE SECTION */}

      <section className="tw-contact-audience-section">
        <div className="tw-contact-container">

          <div className="tw-contact-heading">
            <span className="tw-contact-label">WHO WE CONNECT WITH</span>
            <h2>
              Every connection has a <span>possibility.</span>
            </h2>
            <p>
              Whether you're building a business or exploring investment
              opportunities, let's start a conversation.
            </p>
          </div>

          <div className="tw-contact-audience-grid">

            <div className="tw-audience-card">
              <div className="tw-audience-icon">
                <FaBriefcase />
              </div>

              <span>FOR ENTREPRENEURS</span>
              <h3>Business Owners</h3>

              <p>
                Have a business idea or a growing venture? Share your
                vision and explore potential opportunities.
              </p>

              <a href="#contact-form">
                Submit an enquiry <FaArrowRight />
              </a>
            </div>

            <div className="tw-audience-card featured">
              <div className="tw-audience-icon">
                <FaChartLine />
              </div>

              <span>FOR INVESTORS</span>
              <h3>Potential Investors</h3>

              <p>
                Interested in discovering businesses and exploring
                investment opportunities? Connect with our team.
              </p>

              <a href="#contact-form">
                Connect with us <FaArrowRight />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="tw-contact-cta-section">
        <div className="tw-contact-container">

          <div className="tw-contact-cta">
            <div className="tw-cta-decoration">
              <FaGlobe />
            </div>

            <div className="tw-cta-content">
              <span>YOUR NEXT CONNECTION STARTS HERE</span>

              <h2>
                Let's turn a conversation
                <br />
                into <em>an opportunity.</em>
              </h2>

              <p>
                Tell us what you're working towards.
                We'd love to hear your story.
              </p>

              <a href="#contact-form">
                Start a Conversation <FaArrowRight />
              </a>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}

export default ContactPage;
