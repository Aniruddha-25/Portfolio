import {
  FaAws,
  FaChartLine,
  FaCode,
  FaCss3Alt,
  FaDatabase,
  FaFigma,
  FaGoogle,
  FaHtml5,
  FaJs,
  FaNodeJs,
  FaPython,
  FaReact,
} from "react-icons/fa6";
import {
  SiClaude,
  SiDjango,
  SiFlask,
  SiGsap,
  SiLucide,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiScikitlearn,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import type { IconType } from "react-icons";
import "./SkillIcon.css";

// Technology name -> icon. Add new technologies here.
const skillIcons: Record<string, IconType> = {
  "Amazon Web Services": FaAws,
  Claude: SiClaude,
  CSS: FaCss3Alt,
  Django: SiDjango,
  Figma: FaFigma,
  Firebase: FaGoogle,
  Flask: SiFlask,
  GSAP: SiGsap,
  HTML: FaHtml5,
  JavaScript: FaJs,
  "Lucide React": SiLucide,
  Matplotlib: FaChartLine,
  "Microsoft SQL Server": FaDatabase,
  "Node.js": FaNodeJs,
  NumPy: SiNumpy,
  Pandas: SiPandas,
  PostgreSQL: SiPostgresql,
  Postman: SiPostman,
  Python: FaPython,
  React: FaReact,
  "React.js": FaReact,
  "Scikit-learn": SiScikitlearn,
  TypeScript: SiTypescript,
  Vite: SiVite,
};

function SkillIcon({ name }: { name: string }) {
  const Icon = skillIcons[name] ?? FaCode;

  return (
    <span className="tech-badge">
      <Icon className="icon" aria-hidden="true" />
      <span>{name}</span>
    </span>
  );
}

export default SkillIcon;
