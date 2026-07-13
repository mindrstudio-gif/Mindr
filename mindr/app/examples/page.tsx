import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import ExamplesGallery from "@/components/examples/ExamplesGallery";

export const metadata: Metadata = {
  title: "Examples",
  description:
    "Browse demo campaigns for restaurants, fashion, fitness, real estate, and more — each with a 10-second video concept, caption, and hashtags.",
};

export default function ExamplesPage() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-wrap px-4 sm:px-6">
        <SectionHeading
          as="h1"
          eyebrow="Examples"
          title="See What a MindR Campaign Looks Like."
          lead="Every card below is a fictional demonstration campaign. No live videos were generated — these show the kind of package MindR is being built to deliver."
        />
        <ExamplesGallery />
      </div>
    </section>
  );
}
