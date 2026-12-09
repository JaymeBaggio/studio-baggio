import type { ReactNode } from "react";
import s from "./home-next.module.css";

// The publications that have covered the research, as their own marks: one line with its label,
// real colours, at about text height, straight on the band.
const marks = {
  ftAdviser: { src: "/assets/logos/ft-adviser.png", alt: "FT Adviser", h: 28 },
  professionalAdviser: { src: "/home-next/professional-adviser-print.png", alt: "Professional Adviser", h: 15 },
  theLawyer: { src: "/home-next/the-lawyer.svg", alt: "The Lawyer", h: 14 },
  moneyMarketing: { src: "/home-next/money-marketing-clean.png", alt: "Money Marketing", h: 26 }
} as const;

export type PressMark = keyof typeof marks;

export function PressStrip({
  label,
  order,
  className = "",
  links,
  children
}: {
  label: string;
  order: readonly PressMark[];
  className?: string;
  // Where each mark leads, when the marks are links to the coverage itself.
  links?: Partial<Record<PressMark, string>>;
  children?: ReactNode;
}) {
  return (
    <div className={`${s.press} ${className}`} data-hn-group>
      <p className={`${s.grey} ${s.pressLabel}`} data-hn-item>
        {label}
      </p>
      {order.map((key) => {
        // eslint-disable-next-line @next/next/no-img-element
        const mark = <img key={key} src={marks[key].src} alt={marks[key].alt} style={{ height: marks[key].h }} data-hn-item />;
        const href = links?.[key];
        return href ? (
          <a key={key} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Read the ${marks[key].alt} coverage`}>
            {mark}
          </a>
        ) : (
          mark
        );
      })}
      {children}
    </div>
  );
}
