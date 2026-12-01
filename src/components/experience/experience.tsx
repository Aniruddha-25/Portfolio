import "./experience.css";

import BlurImage from "../blur_image/BlurImage";
import Button from "../button/Button";
import SkillIcon from "../skill_icon/SkillIcon";
import { internshipExperiences, professionalExperiences } from "./experienceData";
import {
  calculateInternshipExperience,
  calculateProfessionalExperience,
  formatExperienceDateRange,
} from "../../utils/experienceCalculator";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

function Experience() {
  const nicoznExperience = internshipExperiences.nicozn;
  const suprajitExperience = internshipExperiences.suprajit;
  const falkondataExperience = professionalExperiences[0];
  const nicoznDuration = calculateInternshipExperience(nicoznExperience);
  const suprajitDuration = calculateInternshipExperience(suprajitExperience);
  const falkondataDuration =
    calculateProfessionalExperience(falkondataExperience);

  const nicoznLogo = new URL(
    "../../assets/img/experience/internship/nicozn-technologies.webp",
    import.meta.url,
  ).href;
  const suprajitLogo = new URL(
    "../../assets/img/experience/internship/suprajit-logo.svg",
    import.meta.url,
  ).href;
  const suprajitNameLogo = new URL(
    "../../assets/img/experience/internship/suprajit-name.svg",
    import.meta.url,
  ).href;
  const falkondataLogo = new URL(
    "../../assets/img/experience/falkondata.webp",
    import.meta.url,
  ).href;

  return (
    <section id="experience" className="section">
      <h2>Experience</h2>

      <div className="experience-list">
        {/* ----------- Experience 1 ----------- */}
        <article className="experience-card">
          <div className="experience-logo">
            <BlurImage src={falkondataLogo} alt="Falkondata Logo" />
          </div>

          <div className="experience-body">
            <div className="experience-header">
              <div>
                <p className="experience-company">
                  {falkondataExperience.companyName}
                </p>
                <p className="experience-project-line">
                  Project: Cloud-Based Healthcare Integration Solutions
                </p>
                <span className="experience-pill">
                  {falkondataExperience.jobTitle}
                </span>
              </div>

              <div className="experience-duration-group">
                <span className="experience-duration">
                  {formatExperienceDateRange(falkondataExperience) ??
                    "Dates unavailable"}
                </span>
                <span
                  className="experience-duration experience-tenure"
                  aria-label={`Falkondata experience: ${falkondataDuration?.label ?? "Duration unavailable"}`}
                >
                  {falkondataDuration?.label ?? "Duration unavailable"}
                </span>
              </div>
            </div>

            <ul className="experience-highlights">
              <li>
                Technologies used :
                <span className="experience-tags">
                  <SkillIcon name="React.js" />
                  <SkillIcon name="Node.js" />
                  <SkillIcon name="Amazon Web Services" />
                  <SkillIcon name="Postman" />
                  <SkillIcon name="Claude" />
                  <SkillIcon name="Microsoft SQL Server" />
                </span>
              </li>

              <li>
                Built and enhanced <strong>React.js</strong> frontend features
                and <strong>Node.js</strong> backend services for healthcare
                workflows.
              </li>
              <li>
                Integrated healthcare systems such as{" "}
                <strong>AdvancedMD</strong> and <strong>SimpleChime</strong>,
                implementing patient data synchronization, HL7 lab-result
                processing, validation, retries, and error handling.
              </li>
              <li>
                Investigated and resolved production issues involving{" "}
                <strong>API failures, duplicate processing, timeouts,</strong>{" "}
                and <strong>rate limits</strong> across healthcare workflows.
              </li>
            </ul>

            <div className="experience-actions">
              <Button
                text="Visit Website"
                href="https://falkondata.com/"
                icon={FaArrowUpRightFromSquare}
              />
            </div>
          </div>
        </article>

        {/* ----------- Experience 2 ----------- */}
        <article className="experience-card">
          <div className="experience-logo dual">
            <BlurImage
              src={suprajitLogo}
              alt="Suprajit Engineering Limited Logo"
              className="suprajit-logo"
            />
            <BlurImage
              src={suprajitNameLogo}
              alt="Suprajit Engineering Limited wordmark"
              className="suprajit-name-logo"
            />
          </div>

          <div className="experience-body">
            <div className="experience-header">
              <div>
                <p className="experience-company">Suprajit Engineering Ltd.</p>
                <p className="experience-project-line">
                  Project: College Placement Management System
                </p>
                <span className="experience-pill">
                  Full Stack Developer Intern (PostgreSQL)
                </span>
              </div>

              <div className="experience-duration-group">
                <span className="experience-duration">
                  {formatExperienceDateRange(suprajitExperience) ??
                    "Dates unavailable"}
                </span>
                <span
                  className="experience-duration experience-tenure"
                  aria-label={`Suprajit Engineering Ltd. experience: ${suprajitDuration?.label ?? "Duration unavailable"}`}
                >
                  {suprajitDuration?.label ?? "Duration unavailable"}
                </span>
              </div>
            </div>

            <ul className="experience-highlights">
              <li>
                Technologies used :
                <span className="experience-tags">
                  <SkillIcon name="HTML" />
                  <SkillIcon name="CSS" />
                  <SkillIcon name="JavaScript" />
                  <SkillIcon name="Node.js" />
                  <SkillIcon name="Flask" />
                  <SkillIcon name="PostgreSQL" />
                </span>
              </li>

              <li>
                Built REST endpoints and SQL views to surface production KPIs;
                introduced reusable cards and tables for varying screen sizes.
              </li>

              <li>
                Collaborated with QA to script accessibility and responsiveness
                checks before UAT releases.
              </li>
            </ul>

            <div className="experience-actions">
              <Button
                text="Visit Website"
                href="https://suprajit.com/"
                icon={FaArrowUpRightFromSquare}
              />
            </div>
          </div>
        </article>
        {/* ----------- Experience 3 ----------- */}
        <article className="experience-card">
          <div className="experience-logo">
            <BlurImage src={nicoznLogo} alt="Nicozn Technologies Logo" />
          </div>

          <div className="experience-body">
            <div className="experience-header">
              <div>
                <p className="experience-company">Nicozn Technologies</p>
                <p className="experience-project-line">
                  Project: Rockside Restaurant Webpage
                </p>
                <span className="experience-pill">
                  Front-End Developer Intern
                </span>
              </div>

              <div className="experience-duration-group">
                <span className="experience-duration">
                  {formatExperienceDateRange(nicoznExperience) ??
                    "Dates unavailable"}
                </span>
                <span
                  className="experience-duration experience-tenure"
                  aria-label={`Nicozn Technologies experience: ${nicoznDuration?.label ?? "Duration unavailable"}`}
                >
                  {nicoznDuration?.label ?? "Duration unavailable"}
                </span>
              </div>
            </div>

            <ul className="experience-highlights">
              <li>
                Technologies used :
                <span className="experience-tags">
                  <SkillIcon name="HTML" />
                  <SkillIcon name="CSS" />
                  <SkillIcon name="JavaScript" />
                  <SkillIcon name="Figma" />
                  <SkillIcon name="GSAP" />
                  <SkillIcon name="Firebase" />
                </span>
              </li>

              <li>
                Built animated hero interactions with GSAP and deployed previews
                with Firebase Hosting for stakeholder demos.
              </li>

              <li>
                Documented responsive guidelines so future interns could extend
                components without breaking layouts.
              </li>
            </ul>

            <div className="experience-actions">
              <Button
                text="Visit Website"
                href="https://nicozn.com/"
                icon={FaArrowUpRightFromSquare}
              />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Experience;
