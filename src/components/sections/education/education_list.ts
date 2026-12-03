export type Education = {
  degree: string;
  institution: string;
  board: string;
  duration: string;
  /** Sprite symbol id: file name of the SVG in src/assets/img/education/ (no extension). */
  logo: string;
  /** The logo's size or aspect ratio, which reserves its space before it loads. */
  logoSize: { width: number; height: number };
  website: string;
};

export const educationList: Education[] = [
  {
    degree: "B.E. in Artificial Intelligence and Machine Learning",
    institution: "Mangalore Institute of Technology & Engineering (MITE)",
    board: "VTU (Visvesvaraya Technological University)",
    duration: "2021 – 2025 | CGPA: 7.25",
    logo: "mite-icon",
    logoSize: { width: 831, height: 1215 },
    website: "https://mite.ac.in/",
  },
  {
    degree: "Pre-University Course (PUC)",
    institution: "Poornaprajna PU College, Adamaru",
    board: "Karnataka School Examination and Assessment Board (KSEAB)",
    duration: "Passout: 2021 | Percentage: 72%",
    logo: "ppc-icon",
    logoSize: { width: 1889, height: 1849 },
    website: "https://poornaprajnaadamaru.edu.in/",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "St. Mary's High School, Mumbai",
    board: "Maharashtra State Board of Secondary & Higher Secondary Education, Pune",
    duration: "Passout: 2019 | Percentage: 72.80%",
    logo: "st-marys-high-school-icon",
    logoSize: { width: 1100, height: 1260 },
    website: "https://stmarysssc.org/",
  },
];