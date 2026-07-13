"use client";

import { useState } from "react";
import { Coins, ShieldCheck } from "lucide-react";
import {
  comparisonRows,
  creditBundles,
  creditPolicies,
  plans,
  pricingFaqs,
} from "@/lib/config/pricing";
import PricingCard from "@/components/cards/PricingCard";
import FaqAccordion from "@/components/ui/FaqAccordion";
import ComingSoonModal from "@/components/ui/ComingSoonModal";
import Button from "@/components/ui/Button";

type Tab = "monthly" | "bundles";

export default function PricingContent() {
  const [tab, setTab] = useState<Tab>("monthly");
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="mt-12">
      {/* Tab switch */}
      <div
        role="tablist"
        aria-label="Choose between monthly plans and one-time credit bundles"
        className="mx-auto flex w-fit rounded-full border border-seam bg-surface p-1.5"
      >
        {(
          [
            { id: "monthly", label: "Monthly Plans" },
            { id: "bundles", label: "One-Time Credit Bundles" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            onClick={() => setTab(t.id)}
            className={`min-h-[44px] rounded-full px-5 text-base font-semibold transition-colors sm:px-7 ${
              tab === t.id ? "bg-pulse text-night" : "text-fog hover:text-snow"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Monthly plans */}
      <div
        role="tabpanel"
        id="panel-monthly"
        aria-labelledby="tab-monthly"
        hidden={tab !== "monthly"}
        className="mt-10"
      >
        <div className="grid items-start gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} onSelect={() => setModalOpen(true)} />
          ))}
        </div>
      </div>

      {/* Credit bundles */}
      <div
        role="tabpanel"
        id="panel-bundles"
        aria-labelledby="tab-bundles"
        hidden={tab !== "bundles"}
        className="mt-10"
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {creditBundles.map((bundle) => (
            <div key={bundle.id} className="flex flex-col rounded-2xl border border-seam bg-surface p-7 shadow-card">
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-pulse/10 text-pulse">
                <Coins className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl font-bold text-snow">{bundle.name}</h3>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-4xl font-bold text-snow">${bundle.price}</span>
                <span className="text-fog">one time</span>
              </p>
              <p className="mt-1 text-lg font-semibold text-pulse-soft">{bundle.credits} video credits</p>
              <p className="mt-3 flex-1 text-fog">{bundle.note}</p>
              <p className="mt-3 text-sm text-fog">Placeholder price — subject to change.</p>
              <Button variant="secondary" className="mt-6 w-full" onClick={() => setModalOpen(true)}>
                Buy {bundle.name}
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* How credits work */}
      <section aria-labelledby="credits-heading" className="mt-16 rounded-2xl border border-seam bg-charcoal p-7 sm:p-9">
        <h2 id="credits-heading" className="flex items-center gap-3 font-display text-2xl font-bold text-snow">
          <ShieldCheck className="h-7 w-7 text-mint" aria-hidden="true" />
          How Credits Work — The Honest Version
        </h2>
        <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
          {creditPolicies.map((policy) => (
            <li key={policy} className="rounded-xl border border-seam bg-surface p-4 leading-relaxed text-snow/90">
              {policy}
            </li>
          ))}
        </ul>
      </section>

      {/* Comparison table */}
      <section aria-labelledby="compare-heading" className="mt-16">
        <h2 id="compare-heading" className="text-center font-display text-3xl font-bold text-snow">
          Compare the Plans
        </h2>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-seam">
          <table className="w-full min-w-[560px] border-collapse bg-surface text-left">
            <thead>
              <tr className="border-b border-seam bg-charcoal">
                <th scope="col" className="p-4 font-semibold text-fog">Feature</th>
                <th scope="col" className="p-4 font-semibold text-snow">Starter</th>
                <th scope="col" className="p-4 font-semibold text-pulse-soft">Creator</th>
                <th scope="col" className="p-4 font-semibold text-snow">Business</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.feature} className="border-b border-seam last:border-0">
                  <th scope="row" className="p-4 font-medium text-snow/90">{row.feature}</th>
                  <td className="p-4 text-fog">{row.starter}</td>
                  <td className="p-4 text-snow">{row.creator}</td>
                  <td className="p-4 text-fog">{row.business}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="pricing-faq-heading" className="mx-auto mt-16 max-w-3xl">
        <h2 id="pricing-faq-heading" className="text-center font-display text-3xl font-bold text-snow">
          Pricing Questions, Answered
        </h2>
        <div className="mt-8">
          <FaqAccordion items={pricingFaqs} />
        </div>
      </section>

      <ComingSoonModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Checkout Opens Soon"
        message="Payments will be connected in the next build phase. Nothing was charged, and today's prices are placeholders that may change before launch."
      />
    </div>
  );
}
