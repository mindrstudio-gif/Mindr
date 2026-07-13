"use client";

import { CheckCircle2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface SelectCardProps {
  label: string;
  hint?: string;
  icon?: LucideIcon;
  selected: boolean;
  onSelect: () => void;
}

/** Large, tappable selection card used for audience, goal, and style choices. */
export default function SelectCard({
  label,
  hint,
  icon: Icon,
  selected,
  onSelect,
}: SelectCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`relative flex min-h-[88px] w-full flex-col items-start justify-center gap-1 rounded-2xl border p-5 text-left transition-all duration-200 ${
        selected
          ? "border-pulse bg-pulse/10 shadow-glow-sm"
          : "border-seam bg-surface hover:border-pulse/40 hover:bg-raised"
      }`}
    >
      {selected && (
        <CheckCircle2
          className="absolute right-4 top-4 h-6 w-6 text-pulse"
          aria-hidden="true"
        />
      )}
      {Icon && <Icon className="mb-1 h-6 w-6 text-pulse" aria-hidden="true" />}
      <span className="pr-8 text-lg font-semibold text-snow">{label}</span>
      {hint && <span className="text-sm text-fog">{hint}</span>}
    </button>
  );
}
