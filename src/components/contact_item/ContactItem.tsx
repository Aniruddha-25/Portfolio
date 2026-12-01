import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { FaGithub, FaInstagram, FaLinkedin, FaPhone, FaWhatsapp } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";
import "./ContactItem.css";

// All contact details live here: the Contact section and the "Let's Connect" modal both read from this map.
const email = "aniruddha.salvankar2523@gmail.com";
const phone = { countryCode: "91", number: "8657809766" };
const phoneDigits = `${phone.countryCode}${phone.number}`;
const phoneDisplay = `+${phone.countryCode} ${phone.number}`;

type Contact = {
  icon: IconType;
  value: string;
  href: string;
  /** Icon colour on the white circle. */
  color: string;
  /** Glow behind the icon on hover. Colour tokens are defined in colour.css. */
  glow: string;
};

const contacts = {
  Phone: {
    icon: FaPhone,
    value: phoneDisplay,
    href: `tel:+${phoneDigits}`,
    color: "var(--icon-phone-color)",
    glow: "var(--icon-phone-shadow-hover)",
  },
  Email: {
    icon: SiGmail,
    value: email,
    href: `mailto:${email}`,
    color: "var(--gmail-primary)",
    glow: "var(--icon-email-shadow-hover)",
  },
  LinkedIn: {
    icon: FaLinkedin,
    value: "Aniruddha Salvankar",
    href: "https://www.linkedin.com/in/aniruddha-salvankar-193642264/",
    color: "var(--icon-linkedin-color)",
    glow: "var(--icon-linkedin-shadow-hover)",
  },
  GitHub: {
    icon: FaGithub,
    value: "Aniruddha-25",
    href: "https://github.com/Aniruddha-25",
    color: "var(--icon-github-color)",
    glow: "var(--icon-github-shadow-hover)",
  },
  WhatsApp: {
    icon: FaWhatsapp,
    value: phoneDisplay,
    href: `https://wa.me/${phoneDigits}`,
    color: "var(--whatsapp-primary)",
    glow: "var(--icon-whatsapp-shadow-hover)",
  },
  Instagram: {
    icon: FaInstagram,
    value: "@urstruly_aniruddha",
    href: "https://www.instagram.com/urstruly_aniruddha",
    color: "var(--instagram-pink)",
    glow: "var(--icon-instagram-shadow-hover)",
  },
} satisfies Record<string, Contact>;

function ContactItem({ name }: { name: keyof typeof contacts }) {
  const { icon: Icon, value, href, color, glow }: Contact = contacts[name];
  const external = /^https?:\/\//.test(href);

  return (
    <a
      className="contact-item"
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
      style={{ "--contact-color": color, "--contact-glow": glow } as CSSProperties}
    >
      <span className="contact-item-icon">
        <Icon className="icon" aria-hidden="true" />
      </span>
      <div>
        <div className="contact-item-label">{name}</div>
        <span className="contact-item-value">{value}</span>
      </div>
    </a>
  );
}

export default ContactItem;
