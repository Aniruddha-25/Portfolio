export type Certification = {
  title: string;
  issuer: string;
  type: string;
  date: string;
  /** Sprite symbol id: file name of the SVG in src/assets/img/certifications/ (no extension). */
  logo: string;
  /** The SVG's viewBox width and height, which give the logo its proportions. */
  logoSize: { width: number; height: number };
  buttons: {
    label: string;
    file: string;
  }[];
};

const withBase = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const certificationsList: Certification[] = [
  {
    title: "SQL (Basic)",
    issuer: "HackerRank",
    type: "Skill Certification Test",
    date: "Apr 2026",
    logo: "hackerrank-icon",
    logoSize: { width: 417.19, height: 460 },
    buttons: [
      {
        label: "View Certificate",
        file: "/data/certifications-and-achievements/hackerrank/sql-(basic)-hackerrank.pdf",
      },
    ],
  },
  {
    title: "Machine Learning A-Z: AI, Python & R + ChatGPT Prize",
    issuer: "Udemy",
    type: "Qualification Certificate",
    date: "Feb 2026",
    logo: "udemy-icon",
    logoSize: { width: 102, height: 38 },
    buttons: [
      {
        label: "View Certificate",
        file: "/data/certifications-and-achievements/udemy/machine-learning-a-z-ai--python-r-certificate-udemy.pdf",
      },
    ],
  },
  {
    title: "TCS ION NQT - Machine Learning",
    issuer: "TCS National Qualifier Test (TCS NQT)",
    type: "National Qualifier Test Certification",
    date: "Jan 2026",
    logo: "tcs-nqt-icon",
    logoSize: { width: 647.02, height: 171.88 },
    buttons: [
      {
        label: "View Certificate",
        file: "/data/certifications-and-achievements/tcs-ion-nqt/ml-jan-2026/tcs-ion-nqt-ml.pdf",
      },
    ],
  },
  {
    title: "TCS iON NQT - IT",
    issuer: "TCS National Qualifier Test (TCS NQT)",
    type: "National Qualifier Test Certification",
    date: "Nov 2025",
    logo: "tcs-nqt-icon",
    logoSize: { width: 647.02, height: 171.88 },
    buttons: [
      {
        label: "View Score Card",
        file: "/data/certifications-and-achievements/tcs-ion-nqt/it-nov-2025/tcs-ion-nqt-it-score-card.pdf",
      },
      {
        label: "View Psychometric",
        file: "/data/certifications-and-achievements/tcs-ion-nqt/it-nov-2025/tcs-ion-nqt-it-psychometric.pdf",
      },
    ],
  },
  {
    title: "Exploratory Data Analysis for Machine Learning",
    issuer: "IBM | Coursera",
    type: "Qualification Certificate",
    date: "Oct 2025",
    logo: "coursera-icon",
    logoSize: { width: 1155.2, height: 163.31 },
    buttons: [
      {
        label: "View Certificate",
        file: "/data/certifications-and-achievements/coursera/ibm-machine-learning-professional-certificate-coursera.pdf",
      },
    ],
  },
].map((certification) => ({
  ...certification,
  buttons: certification.buttons.map((button) => ({
    ...button,
    file: withBase(button.file),
  })),
}));