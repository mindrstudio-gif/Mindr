import Hero from "@/components/home/Hero";
import ProblemSection from "@/components/home/ProblemSection";
import SimplePlan from "@/components/home/SimplePlan";
import WhatYouReceive from "@/components/home/WhatYouReceive";
import InteractiveDemo from "@/components/home/InteractiveDemo";
import WhoItsFor from "@/components/home/WhoItsFor";
import WhyTenSeconds from "@/components/home/WhyTenSeconds";
import Comparison from "@/components/home/Comparison";
import PricingPreview from "@/components/home/PricingPreview";
import Objections from "@/components/home/Objections";
import FinalCta from "@/components/home/FinalCta";
import Reveal from "@/components/ui/Reveal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Reveal>
        <ProblemSection />
      </Reveal>
      <Reveal>
        <SimplePlan />
      </Reveal>
      <Reveal>
        <WhatYouReceive />
      </Reveal>
      <Reveal>
        <InteractiveDemo />
      </Reveal>
      <Reveal>
        <WhoItsFor />
      </Reveal>
      <Reveal>
        <WhyTenSeconds />
      </Reveal>
      <Reveal>
        <Comparison />
      </Reveal>
      <Reveal>
        <PricingPreview />
      </Reveal>
      <Reveal>
        <Objections />
      </Reveal>
      <Reveal>
        <FinalCta />
      </Reveal>
    </>
  );
}
