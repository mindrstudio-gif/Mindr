"use client";

import { useMemo, useState } from "react";
import { Timer } from "lucide-react";
import {
  demoCampaigns,
  goals,
  industries,
  styles,
  type DemoCampaign,
} from "@/lib/config/examples";
import DemoCampaignCard from "@/components/cards/DemoCampaignCard";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import DemoLabel from "@/components/ui/DemoLabel";
import EmptyState from "@/components/ui/EmptyState";
import PlatformBadge from "@/components/ui/PlatformBadge";
import VideoPlaceholder from "@/components/ui/VideoPlaceholder";

const ALL = "All";

interface FilterGroupProps {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}

function FilterGroup({ label, options, value, onChange }: FilterGroupProps) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold uppercase tracking-wide text-fog">
        {label}
      </legend>
      <div className="flex flex-wrap gap-2">
        {[ALL, ...options].map((option) => {
          const active = value === option;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option)}
              className={`min-h-[44px] rounded-full border px-4 text-base font-medium transition-colors ${
                active
                  ? "border-pulse bg-pulse/15 text-pulse-soft"
                  : "border-seam bg-surface text-fog hover:border-pulse/40 hover:text-snow"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function ExamplesGallery() {
  const [industry, setIndustry] = useState<string>(ALL);
  const [style, setStyle] = useState<string>(ALL);
  const [goal, setGoal] = useState<string>(ALL);
  const [selected, setSelected] = useState<DemoCampaign | null>(null);

  const filtered = useMemo(
    () =>
      demoCampaigns.filter(
        (c) =>
          (industry === ALL || c.industry === industry) &&
          (style === ALL || c.style === style) &&
          (goal === ALL || c.goal === goal)
      ),
    [industry, style, goal]
  );

  const clearFilters = () => {
    setIndustry(ALL);
    setStyle(ALL);
    setGoal(ALL);
  };

  return (
    <div className="mt-12">
      <div className="space-y-6 rounded-2xl border border-seam bg-charcoal p-6">
        <FilterGroup label="Industry" options={industries} value={industry} onChange={setIndustry} />
        <FilterGroup label="Style" options={styles} value={style} onChange={setStyle} />
        <FilterGroup label="Goal" options={goals} value={goal} onChange={setGoal} />
      </div>

      <p aria-live="polite" className="mt-6 text-fog">
        Showing {filtered.length} of {demoCampaigns.length} demo campaigns.
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No demo campaigns match those filters."
            description="Try removing a filter or two — every campaign is worth a look."
            message="Let's widen the search a little."
            action={
              <Button variant="secondary" onClick={clearFilters}>
                Clear All Filters
              </Button>
            }
          />
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((campaign) => (
            <DemoCampaignCard
              key={campaign.id}
              campaign={campaign}
              onView={() => setSelected(campaign)}
            />
          ))}
        </div>
      )}

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        maxWidth="max-w-2xl"
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <DemoLabel text="Demo Campaign — Not a Live Customer Video" />
              <span className="inline-flex items-center gap-1 rounded-full bg-pulse/10 px-3 py-1 text-sm font-bold text-pulse-soft">
                <Timer className="h-4 w-4" aria-hidden="true" />
                10 seconds
              </span>
            </div>
            <div className="grid gap-6 sm:grid-cols-[1fr_190px]">
              <div className="space-y-4">
                <p className="text-fog">
                  <span className="font-semibold text-snow">{selected.businessType}</span>
                  {" · "}
                  {selected.goal} · {selected.style}
                </p>
                <div className="rounded-xl border border-seam bg-surface p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-pulse">Strategy</h3>
                  <p className="mt-1.5 leading-relaxed text-snow/90">{selected.strategy}</p>
                </div>
                <div className="rounded-xl border border-seam bg-surface p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-pulse">Video concept</h3>
                  <p className="mt-1.5 leading-relaxed text-snow/90">{selected.concept}</p>
                </div>
                <div className="rounded-xl border border-seam bg-surface p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-pulse">Caption</h3>
                  <p className="mt-1.5 leading-relaxed text-snow/90">{selected.caption}</p>
                  <p className="mt-2 font-medium text-pulse-soft">{selected.hashtags.join(" ")}</p>
                </div>
                <PlatformBadge platform={selected.platform} />
              </div>
              <div className="mx-auto w-full max-w-[190px]">
                <VideoPlaceholder title={selected.title} gradient={selected.thumb} />
              </div>
            </div>
            <div className="flex flex-col gap-3 border-t border-seam pt-5 sm:flex-row">
              <Button href="/create" className="w-full sm:w-auto">
                Create Something Like This
              </Button>
              <Button variant="secondary" className="w-full sm:w-auto" onClick={() => setSelected(null)}>
                Back to Examples
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
