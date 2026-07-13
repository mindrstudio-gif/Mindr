import SectionHeading from "@/components/ui/SectionHeading";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { helpFaqs } from "@/lib/config/help";

export default function Objections() {
  // The first eight questions cover the most common concerns.
  const items = helpFaqs.slice(0, 8);
  return (
    <section className="py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Common Questions"
          title="It Is Normal to Have Questions. Here Are Honest Answers."
          lead="This website currently demonstrates the planned MindR workflow, so you know exactly what to expect."
        />
        <div className="mt-10">
          <FaqAccordion items={items} />
        </div>
      </div>
    </section>
  );
}
