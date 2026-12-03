import "./experience.css";

import Button from "../../common/button/Button";
import InfoCard from "../../common/info_card/InfoCard";
import SkillIcon from "../../common/skill_icon/SkillIcon";
import { internshipExperiences, professionalExperiences } from "./experienceData";
import {
  calculateExperience,
  formatExperienceDateRange,
} from "../../../utils/experienceCalculator";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import spriteUrl from "virtual:experience-sprite";
import { useSpriteWhenNear } from "../../../utils/useSpriteWhenNear";
import { SpriteImage } from "../../common/skeleton/Skeleton";

function Experience() {
  const nicoznExperience = internshipExperiences.nicozn;
  const suprajitExperience = internshipExperiences.suprajit;
  const falkondataExperience = professionalExperiences[0];

  const [sectionRef, sprite] = useSpriteWhenNear(spriteUrl);

  // `id` is the SVG's path inside src/assets/img/experience/ (no extension).
  const logo = (id: string, alt: string, width: number, height: number, className?: string) => (
    <SpriteImage
      sprite={sprite}
      id={id}
      label={alt}
      className={className}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
    />
  );

  const experiences = [
    {
      company: falkondataExperience.companyName,
      project: "Cloud-Based Healthcare Integration Solutions",
      role: falkondataExperience.jobTitle,
      dates: formatExperienceDateRange(falkondataExperience),
      duration: calculateExperience(falkondataExperience)?.label,
      logo: logo("professional/falkondata", "Falkondata Logo", 230, 52),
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
          {logo("internship/suprajit-logo", "Suprajit Engineering Limited Logo", 355, 358, "suprajit-logo")}
          {logo(
            "internship/suprajit-name",
            "Suprajit Engineering Limited wordmark",
            145,
            45,
            "suprajit-name-logo",
          )}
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
      logo: logo("internship/nicozn-technologies", "Nicozn Technologies Logo", 1080, 1080),
      technologies: ["HTML", "CSS", "JavaScript", "Figma", "GSAP", "Firebase"],
      highlights: [
        "Built animated hero interactions with GSAP and deployed previews with Firebase Hosting for stakeholder demos.",
        "Documented responsive guidelines so future interns could extend components without breaking layouts.",
      ],
      website: "https://nicozn.com/",
    },
  ];

  return (
    <section id="experience" className="section" ref={sectionRef}>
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
