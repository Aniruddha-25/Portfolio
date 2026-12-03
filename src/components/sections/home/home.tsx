import "./home.css";
import { lazy, startTransition, Suspense, useEffect, useState } from "react";
import { SkeletonImage } from "../../common/skeleton/Skeleton";
import Button from "../../common/button/Button";
import LoadError from "../../common/load_error/LoadError";
import { useAutoTyping } from "./useAutoTyping";
import { professionalExperiences } from "../experience/experienceData";
import { calculateTotalProfessionalExperience } from "../../../utils/experienceCalculator";
import { FaBriefcase, FaBullseye, FaDownload, FaFigma, FaHandshake, FaLocationDot } from "react-icons/fa6";
import { SiGithubcopilot } from "react-icons/si";
import { TbServerCog } from "react-icons/tb";

// Fetched, with its CSS, the first time it is opened.
const ContactModal = lazy(() =>
  import("./contact_modal/contact_modal").catch(() => ({ default: LoadError })),
);

// Declared outside the component so useAutoTyping gets the same array on every render.
const animatedPhrases = [
  "What People Need",
  "What Businesses Use",
  "What Technology Enables",
];

// Holds the line width so the centered block doesn't shift while typing
const longestPhrase = animatedPhrases.reduce(
  (longest, phrase) => (phrase.length > longest.length ? phrase : longest),
  "",
);

function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [referenceDate, setReferenceDate] = useState(() => new Date());
  const heroImage = new URL("../../../assets/img/img.jpg", import.meta.url).href;

  const typingText = useAutoTyping({
    phrases: animatedPhrases,
    typingSpeed: 100,
    deletingSpeed: 50,
    delayBetweenPhrases: 2500,
  });

  useEffect(() => {
    let timeout: number;
    const scheduleNextDay = () => {
      const nextDay = new Date();
      nextDay.setHours(24, 0, 0, 0);
      timeout = window.setTimeout(() => {
        setReferenceDate(new Date());
        scheduleNextDay();
      }, nextDay.getTime() - Date.now());
    };

    scheduleNextDay();
    return () => window.clearTimeout(timeout);
  }, []);

  const currentProfessionalExperience = professionalExperiences[0];
  const totalProfessionalExperience = calculateTotalProfessionalExperience(
    professionalExperiences,
    referenceDate,
  );
  const totalExperienceLabel = totalProfessionalExperience?.label ?? "Duration unavailable";

  return (
    <>
      <section id="home">
        <div className="hero-grid">
          <div className="hero-text">
            <p className="hero-pill">AI & ML Engineer</p>

            <h1>Hi, I'm Aniruddha Salvankar</h1>

            <p className="hero-lead">
              <span className="static-text">I Create</span>
              <span className="typing-line">
                <span className="typing-sizer" aria-hidden="true">
                  {longestPhrase}
                </span>
                <span>
                  <span className="typing-text">{typingText}</span>
                  <span className="typing-cursor" aria-hidden="true"></span>
                </span>
              </span>
            </p>

            <div className="hero-actions">
              <Button
                text="Download Resume"
                href="./Portfolio/Resume.pdf"
                download="Aniruddha_Salvankar_Resume.pdf"
                icon={FaDownload}
              />

              <Button
                text="Let's Connect"
                icon={FaHandshake}
                onClick={() => startTransition(() => setModalOpen(true))}
              />
            </div>

            <div className="hero-meta">
              <article
                className="hero-meta-block hero-experience"
                aria-label="Current professional experience"
              >
                <span className="hero-label hero-experience-label">
                  <FaBriefcase className="icon" />
                  <span>PROFESSIONAL EXPERIENCE</span>
                </span>
                <span className="hero-value hero-experience-title">
                  {currentProfessionalExperience.jobTitle}
                </span>
                <div className="hero-experience-details">
                  <span className="hero-experience-company">
                    {currentProfessionalExperience.companyName}
                    <span aria-hidden="true"> · </span>
                    {currentProfessionalExperience.workArrangement}
                  </span>
                </div>
                <div className="info-card-durations hero-experience-durations">
                  <span
                    className="info-card-duration info-card-tenure"
                    aria-label={`Total professional experience: ${totalExperienceLabel}`}
                  >
                    {totalExperienceLabel}
                  </span>
                </div>
              </article>

              <div className="hero-meta-block hero-location">
                <span className="hero-label">
                  <FaLocationDot className="icon" />
                  Location
                </span>

                <span className="hero-value">Bangalore, India</span>
              </div>

              <div className="hero-meta-block hero-focus">
                <span className="hero-label">
                  <FaBullseye className="icon" /> Focus
                </span>

                <ul className="hero-value hero-focus-list">
                  <li className="hero-focus-item">
                    <SiGithubcopilot className="icon" /> AI/ML Engineering
                  </li>
                  <li className="hero-focus-item">
                    <TbServerCog className="icon" /> Full-Stack Development
                  </li>
                  <li className="hero-focus-item">
                    <FaFigma className="icon" /> UI/UX Design
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-photo-frame">
              <SkeletonImage
                src={heroImage}
                alt="Aniruddha Salvankar"
                className="hero-photo"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        {modalOpen && <ContactModal onClose={() => setModalOpen(false)} />}
      </Suspense>
    </>
  );
}

export default Home;
