import { CircleHelp, Clock, Wallet } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const problems = [
  {
    icon: CircleHelp,
    title: "You do not know what kind of video to make",
    body: "Staring at a blank screen is the hardest part of marketing. Ideas do not appear on demand.",
  },
  {
    icon: Wallet,
    title: "Professional video production can be expensive",
    body: "Crews, editors, and agencies are often out of reach for a small business budget.",
  },
  {
    icon: Clock,
    title: "Creating content takes too much time",
    body: "You already run a business. Filming, editing, and writing posts is a second job.",
  },
];

export default function ProblemSection() {
  return (
    <section className="bg-charcoal py-20">
      <div className="mx-auto max-w-wrap px-4 sm:px-6">
        <SectionHeading
          eyebrow="The Problem"
          title="Marketing Your Business Should Not Feel This Complicated."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {problems.map((problem) => (
            <div key={problem.title} className="rounded-2xl border border-seam bg-surface p-6">
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ember/15 text-ember-soft">
                <problem.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-bold text-snow">{problem.title}</h3>
              <p className="mt-2 leading-relaxed text-fog">{problem.body}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-12 max-w-2xl text-center font-display text-2xl font-bold leading-snug text-snow sm:text-3xl">
          MindR helps you go from one simple idea to a{" "}
          <span className="text-pulse">complete short-form campaign.</span>
        </p>
      </div>
    </section>
  );
}
