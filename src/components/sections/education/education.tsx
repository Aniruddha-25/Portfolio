import "./education.css";
import { educationList } from "./education_list";
import Button from "../../common/button/Button";
import InfoCard from "../../common/info_card/InfoCard";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import spriteUrl from "virtual:education-sprite";
import { useSpriteWhenNear } from "../../../utils/useSpriteWhenNear";

function Education() {
  const [sectionRef, spriteNeeded] = useSpriteWhenNear();

  return (
    <section id="education" className="section" ref={sectionRef}>
      <h2>Education</h2>

      <div className="info-card-list">
        {educationList.map((edu, index) => (
          <InfoCard
            key={index}
            logo={
              <svg
                role="img"
                aria-label={edu.institution}
                viewBox={`0 0 ${edu.logoSize.width} ${edu.logoSize.height}`}
                {...edu.logoSize}
              >
                <use href={spriteNeeded ? `${spriteUrl}#${edu.logo}` : undefined} />
              </svg>
            }
            title={edu.degree}
            subtitle={edu.institution}
            pill={edu.board}
            date={edu.duration}
            actions={
              <Button
                text="Visit Website"
                href={edu.website}
                icon={FaArrowUpRightFromSquare}
              />
            }
          />
        ))}
      </div>
    </section>
  );
}

export default Education;
