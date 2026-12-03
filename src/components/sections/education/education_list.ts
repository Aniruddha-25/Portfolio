import { resolveImage } from "../../../utils/resolveImage";

export type Education = {
  degree: string;
  institution: string;
  board: string;
  duration: string;
  logo: string;
  /** The logo file's pixel size, which reserves its space before it loads. */
  logoSize: { width: number; height: number };
  website: string;
};

export const educationList: Education[] = [
  {
    degree: "B.E. in Artificial Intelligence and Machine Learning",
    institution: "Mangalore Institute of Technology & Engineering (MITE)",
    board: "VTU (Visvesvaraya Technological University)",
    duration: "2021 – 2025 | CGPA: 7.25",
    logo: "education/mite-icon.webp",
    logoSize: { width: 831, height: 1215 },
    website: "https://mite.ac.in/",
  },
  {
    degree: "Pre-University Course (PUC)",
    institution: "Poornaprajna PU College, Adamaru",
    board: "Karnataka School Examination and Assessment Board (KSEAB)",
    duration: "Passout: 2021 | Percentage: 72%",
    logo: "education/ppc-icon.webp",
    logoSize: { width: 1889, height: 1849 },
    website: "https://poornaprajnaadamaru.edu.in/",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "St. Mary's High School, Mumbai",
    board: "Maharashtra State Board of Secondary & Higher Secondary Education, Pune",
    duration: "Passout: 2019 | Percentage: 72.80%",
    logo: "education/st-marys-high-school-icon.webp",
    logoSize: { width: 1330, height: 1330 },
    website: "https://stmarysssc.org/",
  },
].map((education) => ({
  ...education,
  logo: resolveImage(education.logo),
}));