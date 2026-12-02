import { useEffect } from "react";
import "./contact_modal.css";
import ContactItem from "../../../common/contact_item/ContactItem";
import { FaHandshake, FaXmark } from "react-icons/fa6";

type Props = {
  open: boolean;
  onClose: () => void;
};

function ContactModal({ open, onClose }: Props) {
  // Lock page scrolling while the modal is open.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="contact-model">
      <div className="contact-model-overlay" onClick={onClose}></div>

      <div className="contact-model-card" role="dialog" aria-labelledby="contact-model-title">
        <button type="button" className="contact-model-close" aria-label="Close" onClick={onClose}>
          <FaXmark className="icon" />
        </button>

        <h3 id="contact-model-title" className="contact-model-title">
          <FaHandshake className="icon" /> Let's Connect!
        </h3>

        <p className="contact-model-subtitle">
          Choose your preferred way to reach out
        </p>

        <div className="contact-model-options">
          <ContactItem name="Email" />
          <ContactItem name="GitHub" />
          <ContactItem name="LinkedIn" />
          <ContactItem name="WhatsApp" />
          <ContactItem name="Instagram" />
        </div>
      </div>
    </div>
  );
}

export default ContactModal;
