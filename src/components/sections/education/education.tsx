import "./education.css";
import { educationList } from "./education_list";
import BlurImage from "../../common/blur_image/BlurImage";
import Button from "../../common/button/Button";
import InfoCard from "../../common/info_card/InfoCard";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

function Education() {
  return (
    <section id="education" className="section">
      <h2>Education</h2>

      <div className="info-card-list">
        {educationList.map((edu, index) => (
          <InfoCard
            key={index}
            logo={<BlurImage src={edu.logo} alt={edu.institution} {...edu.logoSize} />}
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
