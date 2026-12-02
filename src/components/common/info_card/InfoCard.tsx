import type { ReactNode } from "react";
import "./InfoCard.css";

type InfoCardProps = {
  /** Image(s) shown in the white logo box. */
  logo: ReactNode;
  title: string;
  subtitle?: ReactNode;
  pill?: string;
  date: string;
  /** Optional second badge next to the date, e.g. the total time spent. */
  tenure?: string;
  /** Extra content under the header, e.g. a list of highlights. */
  children?: ReactNode;
  /** Buttons shown at the bottom of the card. */
  actions?: ReactNode;
};

function InfoCard({ logo, title, subtitle, pill, date, tenure, children, actions }: InfoCardProps) {
  return (
    <article className="info-card">
      <div className="info-card-logo">{logo}</div>

      <div className="info-card-body">
        <div className="info-card-header">
          <div>
            <p className="info-card-title">{title}</p>
            {subtitle && <p className="info-card-subtitle">{subtitle}</p>}
            {pill && <span className="info-card-pill">{pill}</span>}
          </div>

          <div className="info-card-durations">
            <span className="info-card-duration">{date}</span>
            {tenure && (
              <span
                className="info-card-duration info-card-tenure"
                aria-label={`${title} experience: ${tenure}`}
              >
                {tenure}
              </span>
            )}
          </div>
        </div>

        {children}

        {actions && <div className="info-card-actions">{actions}</div>}
      </div>
    </article>
  );
}

export default InfoCard;
