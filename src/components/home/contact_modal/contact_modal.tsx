import { useEffect } from "react";
import "./contact_modal.css";
import ContactItem from "../../contact_item/ContactItem";
import { FaHandshake, FaXmark } from "react-icons/fa6";

type Props = {
  open: boolean;
  onClose: () => void;
};

function ContactModal({ open, onClose }: Props) {
  useEffect(() => {
    console.log("ContactModal render; open=", open);
  }, [open]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className={"contact-model" + (open ? " active" : "")}>
      <div className="contact-model-overlay" onClick={onClose}></div>

      <div className="contact-model-card">
        <button className="contact-model-close" onClick={onClose}>
          <FaXmark className="icon" />
        </button>

        <h3 className="contact-model-title">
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
