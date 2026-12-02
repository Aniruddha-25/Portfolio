import { lazy, Suspense } from "react";
import Navbar from "./components/layout/navigation_bar/navigation_bar";
import Home from "./components/sections/home/home";
import ThemeToggle from "./components/layout/theme_toggle/ThemeToggle";

// Section CSS is imported eagerly (only the JS is lazy) so it always loads
// before responsive.css and the mobile overrides keep winning the cascade.
import "./components/common/info_card/InfoCard.css";
import "./components/sections/about/about.css";
import "./components/sections/experience/experience.css";
import "./components/sections/skills/skills.css";
import "./components/sections/certifications/certifications.css";
import "./components/sections/certifications/certification-viewer.css";
import "./components/sections/education/education.css";
import "./components/sections/projects/projects.css";
import "./components/sections/contact/contact.css";
import "./components/sections/feedback/feedback.css";
import "./components/sections/feedback/feedback_notification.css";

import "./styles/base.css";
import "./styles/colour.css";
import "./styles/responsive.css";

const sections = [
  { id: "about", title: "About Me", Component: lazy(() => import("./components/sections/about/about")) },
  { id: "experience", title: "Experience", Component: lazy(() => import("./components/sections/experience/experience")) },
  { id: "skills", title: "Skills", Component: lazy(() => import("./components/sections/skills/skills")) },
  {
    id: "certifications",
    title: "Certifications / Achievements",
    Component: lazy(() => import("./components/sections/certifications/certifications")),
  },
  { id: "education", title: "Education", Component: lazy(() => import("./components/sections/education/education")) },
  { id: "portfolio", title: "Projects", Component: lazy(() => import("./components/sections/projects/projects")) },
  { id: "contact", title: "Contact", Component: lazy(() => import("./components/sections/contact/contact")) },
  { id: "feedback", title: "Feedback", Component: lazy(() => import("./components/sections/feedback/feedback")) },
];

function App() {
  return (
    <div className="container">
      <Navbar />
      <ThemeToggle />

      <div className="main-content">
        <Home />

        {sections.map(({ id, title, Component }) => (
          // The fallback keeps the section's id and heading in place so the navbar can always find it.
          <Suspense
            key={id}
            fallback={
              <section id={id} className="section">
                <h2>{title}</h2>
              </section>
            }
          >
            <Component />
          </Suspense>
        ))}
      </div>
    </div>
  );
}

export default App;
