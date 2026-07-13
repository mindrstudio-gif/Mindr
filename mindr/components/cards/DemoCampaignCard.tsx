"use client";

import { ArrowRight, Timer } from "lucide-react";
import type { DemoCampaign } from "@/lib/config/examples";
import DemoLabel from "@/components/ui/DemoLabel";
import PlatformBadge from "@/components/ui/PlatformBadge";
import VideoPlaceholder from "@/components/ui/VideoPlaceholder";

interface DemoCampaignCardProps {
  campaign: DemoCampaign;
  onView: () => void;
}

export default function DemoCampaignCard({ campaign, onView }: DemoCampaignCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-seam bg-surface shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-pulse/40 hover:shadow-lift motion-reduce:hover:translate-y-0">
      <div className="relative p-4 pb-0">
        <VideoPlaceholder
          title={campaign.title}
          gradient={campaign.thumb}
          showDemoLabel={false}
          className="mx-auto max-w-[210px]"
        />
        <span className="absolute left-7 top-7 inline-flex items-center gap-1 rounded-full bg-night/80 px-2.5 py-1 text-xs font-bold text-pulse-soft backdrop-blur">
          <Timer className="h-3.5 w-3.5" aria-hidden="true" />
          10 sec
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <DemoLabel text="Demo Campaign" />
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-fog">
            {campaign.businessType}
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-snow">{campaign.title}</h3>
        </div>
        <div className="flex flex-wrap gap-2 text-sm">
          <span className="rounded-full bg-pulse/10 px-3 py-1 font-medium text-pulse-soft">
            {campaign.goal}
          </span>
          <span className="rounded-full bg-ember/15 px-3 py-1 font-medium text-ember-soft">
            {campaign.style}
          </span>
        </div>
        <p className="line-clamp-2 text-fog">{campaign.caption}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <PlatformBadge platform={campaign.platform} />
          <button
            type="button"
            onClick={onView}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 font-semibold text-pulse transition-colors hover:text-pulse-soft"
          >
            View Example
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
