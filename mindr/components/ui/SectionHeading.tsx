import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2" | "h3";
}

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-pulse">
          {eyebrow}
        </p>
      )}
      <Tag className="font-display text-3xl font-bold leading-tight tracking-tight text-snow sm:text-4xl lg:text-[2.75rem]">
        {title}
      </Tag>
      {lead && <p className="mt-4 text-lg leading-relaxed text-fog">{lead}</p>}
    </div>
  );
}
