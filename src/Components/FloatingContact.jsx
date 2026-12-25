import { FaWhatsapp, FaPhone } from "react-icons/fa6";
import "./FloatingContact.css";

const WHATSAPP_NUMBER = "918854019962";
const CALL_NUMBER = "+918854019962";

function FloatingContact() {
  const message = encodeURIComponent(
    "Hello, I want to know more about The Big Whale Show funding opportunities."
  );

  return (
    <div className="tw-floating-contact" aria-label="Quick contact actions">
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="tw-floating-whatsapp"
        aria-label="Contact us on WhatsApp"
      >
        <span className="tw-floating-icon-wrap">
          <FaWhatsapp />
        </span>
        <span className="tw-floating-tooltip">WhatsApp</span>
      </a>

      <a
        href={`tel:${CALL_NUMBER}`}
        className="tw-floating-call"
        aria-label="Call us"
      >
        <span className="tw-floating-icon-wrap">
          <FaPhone />
        </span>
        <span className="tw-floating-tooltip">Call Us</span>
      </a>
    </div>
  );
}

export default FloatingContact;