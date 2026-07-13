import type { LucideIcon } from "lucide-react";

interface BenefitCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function BenefitCard({ icon: Icon, title, description }: BenefitCardProps) {
  return (
    <div className="group rounded-2xl border border-seam bg-surface p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-pulse/40 hover:shadow-lift motion-reduce:hover:translate-y-0">
      <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-pulse/10 text-pulse">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="font-display text-xl font-bold text-snow">{title}</h3>
      <p className="mt-2 leading-relaxed text-fog">{description}</p>
    </div>
  );
}
