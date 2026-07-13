import { CheckCircle2, Timer } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const reasons = [
  "Designed for short-form platforms like Reels, TikTok, and Shorts",
  "Focused on one clear message per video",
  "Easier for business owners to review before posting",
  "Simple to create consistently, week after week",
  "Built for fast social media campaigns",
];

export default function WhyTenSeconds() {
  return (
    <section className="bg-charcoal py-20">
      <div className="mx-auto grid max-w-wrap items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Why 10 Seconds?"
            title="Short Enough to Stay Focused. Long Enough to Make an Impact."
            align="left"
          />
          <ul className="mt-8 space-y-4">
            {reasons.map((reason) => (
              <li key={reason} className="flex items-start gap-3 text-lg text-snow/90">
                <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-mint" aria-hidden="true" />
                {reason}
              </li>
            ))}
          </ul>
        </div>
        <div
          className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center rounded-full border border-seam bg-surface"
          aria-hidden="true"
        >
          <div className="absolute inset-6 rounded-full border border-dashed border-pulse/30" />
          <div className="text-center">
            <Timer className="mx-auto h-10 w-10 text-pulse" />
            <p className="mt-2 font-display text-7xl font-bold text-snow">10</p>
            <p className="text-lg font-medium text-fog">seconds, exactly</p>
            <p className="mt-1 text-sm text-fog/70">9:16 vertical format</p>
          </div>
        </div>
      </div>
    </section>
  );
}
