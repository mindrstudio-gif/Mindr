"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import PricingCard from "@/components/cards/PricingCard";
import ComingSoonModal from "@/components/ui/ComingSoonModal";
import Button from "@/components/ui/Button";
import { creditExplanation, plans, pricingDisclaimer } from "@/lib/config/pricing";

export default function PricingPreview() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="bg-charcoal py-20">
      <div className="mx-auto max-w-wrap px-4 sm:px-6">
        <SectionHeading
          eyebrow="Pricing Preview"
          title="Simple Plans Built Around Credits."
          lead={
            <>
              {creditExplanation} {pricingDisclaimer}
            </>
          }
        />
        <div className="mt-12 grid items-start gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} onSelect={() => setModalOpen(true)} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/pricing" variant="secondary">
            See Full Pricing Details
          </Button>
        </div>
      </div>
      <ComingSoonModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Checkout Opens Soon"
        message="Plans and payments will be connected in the next build phase. Today's prices are placeholders and may change before launch."
      />
    </section>
  );
}
