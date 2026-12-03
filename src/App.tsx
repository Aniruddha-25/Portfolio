import Navbar from "./components/layout/navigation_bar/navigation_bar";
import Home from "./components/sections/home/home";
import ThemeToggle from "./components/layout/theme_toggle/ThemeToggle";

// CSS order matters: the shared card, then each section's tweaks, then global and responsive styles.
// Keep the section imports below these.
import "./components/common/info_card/InfoCard.css";
import "./components/sections/about/about.css";
import "./components/sections/experience/experience.css";
import "./components/sections/skills/skills.css";
import "./components/sections/certifications/certifications.css";
import "./components/sections/education/education.css";
import "./components/sections/projects/projects.css";
import "./components/sections/contact/contact.css";
import "./components/sections/feedback/feedback.css";
import "./components/sections/feedback/feedback_notification.css";

import "./styles/base.css";
import "./styles/colour.css";
import "./styles/responsive.css";

import About from "./components/sections/about/about";
import Experience from "./components/sections/experience/experience";
import Skills from "./components/sections/skills/skills";
import Certifications from "./components/sections/certifications/certifications";
import Education from "./components/sections/education/education";
import Projects from "./components/sections/projects/projects";
import Contact from "./components/sections/contact/contact";
import Feedback from "./components/sections/feedback/feedback";

function App() {
  return (
    <div className="container">
      <Navbar />
      <ThemeToggle />

      <div className="main-content">
        <Home />

        <About />
        <Experience />
        <Skills />
        <Certifications />
        <Education />
        <Projects />
        <Contact />
        <Feedback />
      </div>
    </div>
  );
}

export default App;
