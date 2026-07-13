interface StepCardProps {
  number: number;
  title: string;
  description: string;
}

export default function StepCard({ number, title, description }: StepCardProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-seam bg-surface p-7 shadow-card">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -top-7 font-display text-[7rem] font-bold leading-none text-pulse/10"
      >
        {number}
      </span>
      <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-pulse text-2xl font-bold text-night">
        {number}
      </span>
      <h3 className="font-display text-2xl font-bold text-snow">{title}</h3>
      <p className="mt-2 text-lg leading-relaxed text-fog">{description}</p>
    </div>
  );
}
