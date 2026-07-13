import SectionHeading from "@/components/ui/SectionHeading";
import StepCard from "@/components/cards/StepCard";

const steps = [
  {
    title: "Tell MindR About Your Business",
    description: "Add what you sell, who your customers are, and what you want to promote.",
  },
  {
    title: "Choose the Style",
    description: "Pick a look such as cinematic, funny, luxury, animated, emotional, or bold.",
  },
  {
    title: "Receive Your Marketing Package",
    description:
      "Get a 10-second video, campaign direction, caption, hashtags, and posting recommendation.",
  },
];

export default function SimplePlan() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-wrap px-4 sm:px-6">
        <SectionHeading
          eyebrow="The Simple Plan"
          title="Three Steps. One Finished Campaign."
          lead="No blank pages, no editing software, no marketing jargon."
        />
        <ol className="mt-12 grid list-none gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title}>
              <StepCard number={i + 1} title={step.title} description={step.description} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
