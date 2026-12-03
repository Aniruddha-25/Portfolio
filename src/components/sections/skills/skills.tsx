import "./skills.css";
import { useEffect, useRef, useState } from "react";
import { skillsList } from "./skills_list";
import spriteUrl from "virtual:skills-sprite";

// The sprite is one file holding every skill icon. It is requested only once this section is
// close to the screen; all the icons then share that one download.
function useSpriteWhenNear() {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return [ref, near] as const;
}

function Skills() {
  const [sectionRef, spriteNeeded] = useSpriteWhenNear();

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
                  <svg role="img" aria-label={item.name} className="skill-icon">
                    <use href={spriteNeeded ? `${spriteUrl}#${item.icon}` : undefined} />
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
