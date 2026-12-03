import "./projects.css";
import { projectsList } from "./projects_list";
import { SkeletonImage } from "../../common/skeleton/Skeleton";
import Button from "../../common/button/Button";
import SkillIcon from "../../common/skill_icon/SkillIcon";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

function Projects() {
  return (
    <section id="portfolio" className="section">
      <h2>Projects</h2>

      <div className="project-cards-container">
        {projectsList.map((project, index) => (
          <div className="project-card" key={index}>
            <SkeletonImage
              src={project.image}
              alt={project.title}
              className="project-img"
            />

            <div className="project-overlay">
              <div className="project-overlay-content">
                <div className="project-programs" role="group" aria-label="Programs used">
                  <div className="project-programs-list">
                    {project.programsUsed.map((program) => (
                      <SkillIcon name={program} key={program} />
                    ))}
                  </div>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <Button
                  text="View Source Code"
                  href={project.link}
                  icon={FaArrowUpRightFromSquare}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
