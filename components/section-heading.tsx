import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, description, light = false }: { eyebrow: ReactNode; title: ReactNode; description: string; light?: boolean }) {
  return (
    <div className={`section-heading ${light ? "section-heading-light" : ""}`}>
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}
