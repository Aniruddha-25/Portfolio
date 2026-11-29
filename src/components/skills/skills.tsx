import "./skills.css";
import { skillsList } from "./skills_list";
import spriteUrl from "virtual:skills-sprite";

function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>

      <ul className="skills-list">
        {skillsList.map((category, index) => (
          <li className="skill visible" key={index}>
            <div className="skill-item">
              <div className="skill-name" style={{ fontWeight: "bold" }}>
                <category.icon className="icon" /> {category.title}
              </div>
            </div>

            <ul className="skill-details">
              {category.items.map((item, i) => (
                <li key={i}>
                  <svg role="img" aria-label={item.name} className="skill-icon">
                    <use href={`${spriteUrl}#${item.icon}`} />
                  </svg>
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
