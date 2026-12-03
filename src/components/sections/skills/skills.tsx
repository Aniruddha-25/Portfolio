import "./skills.css";
import { skillsList } from "./skills_list";
import spriteUrl from "virtual:skills-sprite";
import { useSpriteWhenNear } from "../../../utils/useSpriteWhenNear";
import { SpriteImage } from "../../common/skeleton/Skeleton";

function Skills() {
  const [sectionRef, sprite] = useSpriteWhenNear(spriteUrl);

  return (
    <section id="skills" className="section" ref={sectionRef}>
      <h2>Skills</h2>

      <ul className="skills-list">
        {skillsList.map((category, index) => (
          <li className="skill" key={index}>
            <div className="skill-item">
              <div className="skill-name">
                <category.icon className="icon" /> {category.title}
              </div>
            </div>

            <ul className="skill-details">
              {category.items.map((item, i) => (
                <li key={i}>
                  <SpriteImage sprite={sprite} id={item.icon} label={item.name} className="skill-icon" />
                  {item.name}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
