import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import PricingContent from "@/components/pricing/PricingContent";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple credit-based plans for 10-second animated advertisements. One successful video generation uses one credit. Placeholder pricing — checkout opens in a later phase.",
};

export default function PricingPage() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-wrap px-4 sm:px-6">
        <SectionHeading
          as="h1"
          eyebrow="Pricing"
          title="One Credit. One Finished Video."
          lead="A successful video generation uses one credit, and every video comes with its full marketing package. Prices below are placeholders and may change before launch."
        />
        <PricingContent />
      </div>
    </section>
  );
}
