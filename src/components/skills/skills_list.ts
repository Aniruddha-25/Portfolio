import { FaCode, FaDatabase, FaReact, FaSitemap, FaSquareGit } from "react-icons/fa6";
import { SiGithubcopilot } from "react-icons/si";
import type { IconType } from "react-icons";

export type SkillItem = {
  name: string;
  // Sprite symbol id: "<folder>/<file name>" of the SVG in src/assets/img/skills/ (no extension).
  icon: string;
};

export type SkillCategory = {
  title: string;
  icon: IconType;
  items: SkillItem[];
};

export const skillsList: SkillCategory[] = [
  {
    title: "Languages",
    icon: FaCode,
    items: [
      { name: "Python", icon: "languages/python" },
      { name: "Java", icon: "languages/java" },
      { name: "C", icon: "languages/c" },
      { name: "C++", icon: "languages/cpp" },
    ],
  },
  {
    title: "Front-End Development",
    icon: FaReact,
    items: [
      { name: "React", icon: "front-end-development/react" },
      { name: "HTML", icon: "front-end-development/html" },
      { name: "CSS", icon: "front-end-development/css" },
      { name: "JavaScript", icon: "front-end-development/javascript" },
    ],
  },
  {
    title: "Database",
    icon: FaDatabase,
    items: [
      { name: "MySQL", icon: "database/mysql" },
      { name: "PostgreSQL", icon: "database/postgresql" },
      { name: "MongoDB", icon: "database/mongodb" },
      { name: "Microsoft SQL Server", icon: "database/microsoft-sql-server" },
    ],
  },
  {
    title: "Frameworks",
    icon: FaSitemap,
    items: [
      { name: "Django", icon: "frameworks/django" },
      { name: "Flask", icon: "frameworks/flask" },
      { name: "Node.js", icon: "frameworks/node.js" },
    ],
  },
  {
    title: "Data Analytics & ML Tooling",
    icon: SiGithubcopilot,
    items: [
      { name: "Pandas", icon: "data-ml-tools/pandas" },
      { name: "NumPy", icon: "data-ml-tools/numpy" },
      { name: "Matplotlib", icon: "data-ml-tools/matplotlib" },
      { name: "Scikit-learn", icon: "data-ml-tools/scikit-learn" },
      { name: "Seaborn", icon: "data-ml-tools/seaborn" },
    ],
  },
  {
    title: "Tools & Technologies",
    icon: FaSquareGit,
    items: [
      { name: "GitHub", icon: "tools-and-technologies/github-icon" },
      { name: "VS Code", icon: "tools-and-technologies/vs-code" },
      { name: "Amazon Web Services", icon: "tools-and-technologies/aws" },
      { name: "Postman", icon: "tools-and-technologies/postman" },
      { name: "Linux (Ubuntu)", icon: "tools-and-technologies/linux" },
      { name: "Jupyter Notebook", icon: "tools-and-technologies/jupyter" },
      { name: "Claude", icon: "tools-and-technologies/claude" },
    ],
  },
];
