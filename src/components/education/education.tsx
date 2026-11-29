import "./education.css";
import { educationList } from "./education_list";
import BlurImage from "../blur_image/BlurImage";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

function Education() {
  return (
    <section id="education" className="section">
      <h2>Education</h2>

      <div className="education-list">
        {educationList.map((edu, index) => (
          <article className="education-card visible" key={index}>
            <div className="education-logo">
              <BlurImage src={edu.logo} alt={edu.institution} />
            </div>

            <div className="education-body">
              <div className="education-header">
                <div>
                  <p className="education-degree">{edu.degree}</p>
                  <p className="education-institution">{edu.institution}</p>
                  <span className="certification-pill">{edu.board}</span>
                </div>

                <span className="education-duration">{edu.duration}</span>
              </div>

              <div className="education-actions">
                <a
                  className="btn"
                  href={edu.website}
                  target="_blank"
                  rel="noopener"
                >
                  <FaArrowUpRightFromSquare className="icon" />
                  <span>Visit Website</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Education;
