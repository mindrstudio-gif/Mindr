"use client";

import { Check, Sparkles } from "lucide-react";
import type { PricingPlan } from "@/lib/config/pricing";
import Button from "@/components/ui/Button";

interface PricingCardProps {
  plan: PricingPlan;
  onSelect: () => void;
}

export default function PricingCard({ plan, onSelect }: PricingCardProps) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl border p-7 shadow-card transition-transform duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${
        plan.recommended
          ? "border-pulse/60 bg-surface shadow-glow-sm"
          : "border-seam bg-surface"
      }`}
    >
      {plan.recommended && (
        <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-pulse px-4 py-1 text-sm font-bold text-night">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Recommended
        </span>
      )}
      <h3 className="font-display text-2xl font-bold text-snow">{plan.name}</h3>
      <p className="mt-1 text-fog">{plan.audience}</p>
      <p className="mt-5 flex items-baseline gap-2">
        <span className="font-display text-5xl font-bold text-snow">${plan.monthlyPrice}</span>
        <span className="text-fog">/ month</span>
      </p>
      <p className="mt-1 text-sm text-fog">Placeholder price — subject to change.</p>
      <ul className="mt-6 flex-1 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-snow/90">
            <Check className="mt-1 h-5 w-5 shrink-0 text-mint" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
      <Button
        variant={plan.recommended ? "primary" : "secondary"}
        className="mt-7 w-full"
        onClick={onSelect}
      >
        Choose {plan.name}
      </Button>
    </div>
  );
}
