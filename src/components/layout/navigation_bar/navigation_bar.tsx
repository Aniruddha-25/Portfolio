import { useEffect, useState } from "react";
import useNavigation from "./useNavigation";
import { FaAddressCard, FaBrain, FaBuildingUser, FaCertificate, FaComment, FaGitAlt, FaGraduationCap, FaHouse, FaLaptop, FaUser } from "react-icons/fa6";

const links = [
  { id: "home", label: "Home", Icon: FaHouse },
  { id: "about", label: "About", Icon: FaUser },
  { id: "experience", label: "Experience", Icon: FaBuildingUser },
  { id: "skills", label: "Skills", Icon: FaBrain },
  { id: "certifications", label: "Certifications", Icon: FaCertificate },
  { id: "education", label: "Education", Icon: FaGraduationCap },
  { id: "portfolio", label: "Projects", Icon: FaGitAlt },
  { id: "contact", label: "Contact", Icon: FaAddressCard },
  { id: "feedback", label: "Feedback", Icon: FaComment },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  useNavigation();

  useEffect(() => {
    document.body.classList.toggle("sidebar-open", open);
    return () => document.body.classList.remove("sidebar-open");
  }, [open]);

  const closeSidebar = () => setOpen(false);

  return (
    <>
      {/* Hamburger Button */}
      <button
        type="button"
        className="hamburger"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        &#9776;
      </button>

      {/* Sidebar */}
      <nav className={`sidebar ${open ? "active" : ""}`}>
        <div className="logo">
          <FaLaptop className="icon" /> Portfolio
        </div>

        <ul>
          {links.map(({ id, label, Icon }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={closeSidebar}>
                <Icon className="icon" /> {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Backdrop: always mounted so it can fade in and out */}
      <div
        className={`sidebar-backdrop ${open ? "visible" : ""}`}
        aria-hidden="true"
        onClick={closeSidebar}
      />

    </>
  );
}

export default Navbar;
