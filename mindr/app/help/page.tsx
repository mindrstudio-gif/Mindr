import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import HelpContent from "@/components/help/HelpContent";

export const metadata: Metadata = {
  title: "Help",
  description:
    "Friendly answers about creating videos, choosing styles, credits, downloads, and getting support from MindR.",
};

export default function HelpPage() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-wrap px-4 sm:px-6">
        <SectionHeading
          as="h1"
          eyebrow="Help Center"
          title="How Can We Help You Today?"
          lead="Search a topic, browse the guides, or send us a message. Plain answers, no jargon."
        />
        <HelpContent />
      </div>
    </section>
  );
}
