import "./certifications.css";
import { lazy, startTransition, Suspense, useState } from "react";
import { certificationsList } from "./certifications_list";
import LoadError from "../../common/load_error/LoadError";
import Button from "../../common/button/Button";
import InfoCard from "../../common/info_card/InfoCard";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { SiCoursera, SiHackerrank, SiTcs, SiUdemy } from "react-icons/si";
import type { IconType } from "react-icons";
import spriteUrl from "virtual:certifications-sprite";
import { useSpriteWhenNear } from "../../../utils/useSpriteWhenNear";

// Fetched, with its CSS and progress ring, the first time a certificate is opened.
const CertificationViewer = lazy(() =>
  import("./certification_viewer").catch(() => ({ default: LoadError })),
);

// Brand icon shown directly before each provider name. Multi-provider issuers
// (e.g. "IBM | Coursera") are split on " | " and displayed in reverse (Coursera | IBM),
// so each provider gets its own icon.
// IBM has no icon in the installed react-icons package, so it is shown as text only.
// "optical" icons carry their visual weight below the center of their SVG box
// (Udemy, TCS), so they get an extra icon-specific upward correction in CSS.
const providerIcons: Record<string, { Icon: IconType; optical?: string }> = {
  HackerRank: { Icon: SiHackerrank },
  Udemy: { Icon: SiUdemy, optical: "certification-brand-udemy" },
  Coursera: { Icon: SiCoursera },
  "TCS National Qualifier Test (TCS NQT)": { Icon: SiTcs, optical: "certification-brand-tcs" },
};

function Certifications() {
  // The certificate shown in the viewer, if it is open.
  const [viewerUrl, setViewerUrl] = useState<string | null>(null);
  const [sectionRef, spriteNeeded] = useSpriteWhenNear();

  const openCertificate = (file: string) => {
    // Prefer in-app viewer for PDF certificates, fallback to new tab otherwise
    if (file.toLowerCase().endsWith(".pdf")) {
      // A transition opens the viewer as soon as it arrives, without React's fallback delay.
      startTransition(() => setViewerUrl(file));
    } else {
      window.open(file, "_blank");
    }
  };

  return (
    <>
      <section id="certifications" className="section" ref={sectionRef}>
        <h2>Certifications / Achievements</h2>

        <div className="info-card-list">
          {certificationsList.map((cert, index) => (
            <InfoCard
              key={index}
              logo={
                <svg
                  role="img"
                  aria-label={cert.title}
                  viewBox={`0 0 ${cert.logoSize.width} ${cert.logoSize.height}`}
                >
                  <use href={spriteNeeded ? `${spriteUrl}#${cert.logo}` : undefined} />
                </svg>
              }
              title={cert.title}
              subtitle={cert.issuer.split(" | ").reverse().map((provider, i) => {
                const brand = providerIcons[provider];
                return (
                  <span className="certification-provider" key={provider}>
                    {i > 0 && (
                      <span className="certification-provider-separator" aria-hidden="true">
                        |
                      </span>
                    )}
                    {brand && (
                      <brand.Icon
                        className={`icon ${brand.optical ?? ""}`.trim()}
                        aria-hidden="true"
                      />
                    )}
                    <span>{provider}</span>
                  </span>
                );
              })}
              pill={cert.type}
              date={cert.date}
              actions={cert.buttons.map((btn, i) => (
                <Button
                  key={i}
                  text={btn.label}
                  icon={FaArrowUpRightFromSquare}
                  onClick={() => openCertificate(btn.file)}
                />
              ))}
            />
          ))}
        </div>
      </section>

      {/* Outside the section: its content-visibility would trap a fixed-position dialog. */}
      <Suspense fallback={null}>
        {viewerUrl && <CertificationViewer pdfUrl={viewerUrl} onClose={() => setViewerUrl(null)} />}
      </Suspense>
    </>
  );
}

export default Certifications;
