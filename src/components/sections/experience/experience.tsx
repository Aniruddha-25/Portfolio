import "./experience.css";

import BlurImage from "../../common/blur_image/BlurImage";
import Button from "../../common/button/Button";
import InfoCard from "../../common/info_card/InfoCard";
import SkillIcon from "../../common/skill_icon/SkillIcon";
import { internshipExperiences, professionalExperiences } from "./experienceData";
import {
  calculateExperience,
  formatExperienceDateRange,
} from "../../../utils/experienceCalculator";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

function Experience() {
  const nicoznExperience = internshipExperiences.nicozn;
  const suprajitExperience = internshipExperiences.suprajit;
  const falkondataExperience = professionalExperiences[0];

  const nicoznLogo = new URL(
    "../../../assets/img/experience/internship/nicozn-technologies.webp",
    import.meta.url,
  ).href;
  const suprajitLogo = new URL(
    "../../../assets/img/experience/internship/suprajit-logo.svg",
    import.meta.url,
  ).href;
  const suprajitNameLogo = new URL(
    "../../../assets/img/experience/internship/suprajit-name.svg",
    import.meta.url,
  ).href;
  const falkondataLogo = new URL(
    "../../../assets/img/experience/falkondata.webp",
    import.meta.url,
  ).href;

  const experiences = [
    {
      company: falkondataExperience.companyName,
      project: "Cloud-Based Healthcare Integration Solutions",
      role: falkondataExperience.jobTitle,
      dates: formatExperienceDateRange(falkondataExperience),
      duration: calculateExperience(falkondataExperience)?.label,
      logo: <BlurImage src={falkondataLogo} alt="Falkondata Logo" width={230} height={52} />,
      technologies: [
        "React.js",
        "Node.js",
        "Amazon Web Services",
        "Postman",
        "Claude",
        "Microsoft SQL Server",
      ],
      highlights: [
        <>
          Built and enhanced <strong>React.js</strong> frontend features
          and <strong>Node.js</strong> backend services for healthcare
          workflows.
        </>,
        <>
          Integrated healthcare systems such as{" "}
          <strong>AdvancedMD</strong> and <strong>SimpleChime</strong>,
          implementing patient data synchronization, HL7 lab-result
          processing, validation, retries, and error handling.
        </>,
        <>
          Investigated and resolved production issues involving{" "}
          <strong>API failures, duplicate processing, timeouts,</strong>{" "}
          and <strong>rate limits</strong> across healthcare workflows.
        </>,
      ],
      website: "https://falkondata.com/",
    },
    {
      company: "Suprajit Engineering Ltd.",
      project: "College Placement Management System",
      role: "Full Stack Developer Intern (PostgreSQL)",
      dates: formatExperienceDateRange(suprajitExperience),
      duration: calculateExperience(suprajitExperience)?.label,
      logo: (
        <>
          <BlurImage
            src={suprajitLogo}
            alt="Suprajit Engineering Limited Logo"
            className="suprajit-logo"
            width={355}
            height={358}
          />
          <BlurImage
            src={suprajitNameLogo}
            alt="Suprajit Engineering Limited wordmark"
            className="suprajit-name-logo"
            width={145}
            height={45}
          />
        </>
      ),
      technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Flask", "PostgreSQL"],
      highlights: [
        "Built REST endpoints and SQL views to surface production KPIs; introduced reusable cards and tables for varying screen sizes.",
        "Collaborated with QA to script accessibility and responsiveness checks before UAT releases.",
      ],
      website: "https://suprajit.com/",
    },
    {
      company: "Nicozn Technologies",
      project: "Rockside Restaurant Webpage",
      role: "Front-End Developer Intern",
      dates: formatExperienceDateRange(nicoznExperience),
      duration: calculateExperience(nicoznExperience)?.label,
      logo: <BlurImage src={nicoznLogo} alt="Nicozn Technologies Logo" width={1080} height={1080} />,
      technologies: ["HTML", "CSS", "JavaScript", "Figma", "GSAP", "Firebase"],
      highlights: [
        "Built animated hero interactions with GSAP and deployed previews with Firebase Hosting for stakeholder demos.",
        "Documented responsive guidelines so future interns could extend components without breaking layouts.",
      ],
      website: "https://nicozn.com/",
    },
  ];

  return (
    <section id="experience" className="section">
      <h2>Experience</h2>

      <div className="info-card-list">
        {experiences.map((experience) => (
          <InfoCard
            key={experience.company}
            logo={experience.logo}
            title={experience.company}
            subtitle={`Project: ${experience.project}`}
            pill={experience.role}
            date={experience.dates ?? "Dates unavailable"}
            tenure={experience.duration ?? "Duration unavailable"}
            actions={
              <Button
                text="Visit Website"
                href={experience.website}
                icon={FaArrowUpRightFromSquare}
              />
            }
          >
            <ul className="experience-highlights">
              <li>
                Technologies used :
                <span className="experience-tags">
                  {experience.technologies.map((name) => (
                    <SkillIcon key={name} name={name} />
                  ))}
                </span>
              </li>

              {experience.highlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>
          </InfoCard>
        ))}
      </div>
    </section>
  );
}

export default Experience;
