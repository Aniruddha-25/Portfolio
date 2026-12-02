import "./contact.css"
import { FaAddressBook } from "react-icons/fa6";
import ContactItem from "../../common/contact_item/ContactItem";

function Contact() {
  return (
    <section id="contact" className="section">
      <h2 className="contact-title">
        <FaAddressBook className="icon" /> Contact
      </h2>

      <div className="contact-glass-card">
        <ContactItem name="Phone" />
        <ContactItem name="Email" />
        <ContactItem name="LinkedIn" />
      </div>
    </section>
  );
}

export default Contact;
