import { lazy, Suspense } from "react";
import Navbar from "./components/navigation_bar/navigation_bar";
import Home from "./components/home/home";

import "./styles/base.css";
import "./styles/colour.css";
import "./styles/responsive.css";

const sections = [
  { id: "about", title: "About Me", Component: lazy(() => import("./components/about/about")) },
  { id: "experience", title: "Experience", Component: lazy(() => import("./components/experience/experience")) },
  { id: "skills", title: "Skills", Component: lazy(() => import("./components/skills/skills")) },
  {
    id: "certifications",
    title: "Certifications / Achievements",
    Component: lazy(() => import("./components/certifications/certifications")),
  },
  { id: "education", title: "Education", Component: lazy(() => import("./components/education/education")) },
  { id: "portfolio", title: "Projects", Component: lazy(() => import("./components/projects/projects")) },
  { id: "contact", title: "Contact", Component: lazy(() => import("./components/contact/contact")) },
  { id: "feedback", title: "Feedback", Component: lazy(() => import("./components/feedback/feedback")) },
];

function App() {
  return (
    <div className="container">
      <Navbar />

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
