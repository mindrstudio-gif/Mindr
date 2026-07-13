import { Check, Minus } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const traditional = [
  "Requires planning before anything is filmed",
  "Can be expensive for a small business",
  "May take days or weeks to deliver",
  "Often requires several people",
];

const mindr = [
  "Guided questions in plain language",
  "One clear workflow from idea to video",
  "Fixed 10-second format, ready for social",
  "Strategy and video package together",
  "Designed for owners without production experience",
];

export default function Comparison() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-wrap px-4 sm:px-6">
        <SectionHeading
          eyebrow="A Fair Comparison"
          title="Two Honest Paths to a Marketing Video."
          lead="Traditional production is powerful — it is simply built for bigger budgets and timelines."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-seam bg-surface p-7">
            <h3 className="font-display text-2xl font-bold text-snow">
              Traditional Video Production
            </h3>
            <ul className="mt-5 space-y-3.5">
              {traditional.map((item) => (
                <li key={item} className="flex items-start gap-3 text-fog">
                  <Minus className="mt-1 h-5 w-5 shrink-0 text-fog/60" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-pulse/40 bg-surface p-7 shadow-glow-sm">
            <h3 className="font-display text-2xl font-bold text-snow">
              Mind<span className="text-pulse">R</span>
            </h3>
            <ul className="mt-5 space-y-3.5">
              {mindr.map((item) => (
                <li key={item} className="flex items-start gap-3 text-snow/90">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-mint" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
