import "./education.css";
import { educationList } from "./education_list";
import Button from "../../common/button/Button";
import InfoCard from "../../common/info_card/InfoCard";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import spriteUrl from "virtual:education-sprite";
import { useSpriteWhenNear } from "../../../utils/useSpriteWhenNear";
import { SpriteImage } from "../../common/skeleton/Skeleton";

function Education() {
  const [sectionRef, sprite] = useSpriteWhenNear(spriteUrl);

  return (
    <section id="education" className="section" ref={sectionRef}>
      <h2>Education</h2>

      <div className="info-card-list">
        {educationList.map((edu, index) => (
          <InfoCard
            key={index}
            logo={
              <SpriteImage
                sprite={sprite}
                id={edu.logo}
                label={edu.institution}
                viewBox={`0 0 ${edu.logoSize.width} ${edu.logoSize.height}`}
                {...edu.logoSize}
              />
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
