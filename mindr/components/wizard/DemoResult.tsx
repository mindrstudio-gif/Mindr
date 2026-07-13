"use client";

import { Copy, RotateCcw, Save } from "lucide-react";
import type { DemoCampaignResult } from "./buildCampaign";
import Button from "@/components/ui/Button";
import DemoLabel from "@/components/ui/DemoLabel";
import MindRMascot from "@/components/mascot/MindRMascot";
import VideoPlaceholder from "@/components/ui/VideoPlaceholder";
import { useToast } from "@/components/ui/Toast";

interface DemoResultProps {
  result: DemoCampaignResult;
  photoUrl: string | null;
  onStartOver: () => void;
}

function ResultBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-seam bg-surface p-4">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-pulse">{label}</h3>
      <div className="mt-1.5 leading-relaxed text-snow/90">{children}</div>
    </div>
  );
}

export default function DemoResult({ result, photoUrl, onStartOver }: DemoResultProps) {
  const showToast = useToast();

  const copy = (text: string, message: string) => {
    void navigator.clipboard?.writeText(text).catch(() => undefined);
    showToast(message);
  };

  return (
    <div>
      <div className="mb-6 flex flex-col items-center gap-3 text-center">
        <MindRMascot state="success" size={100} message="You can review everything before publishing." />
        <DemoLabel text="Demo Campaign — No Live Video Was Generated" />
        <h2 className="font-display text-3xl font-bold text-snow">{result.title}</h2>
        <p className="text-fog">
          Recommended platform: <span className="font-semibold text-snow">{result.platform}</span>
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-[1fr_210px]">
        <div className="space-y-4">
          <ResultBlock label="Strategy summary">{result.strategy}</ResultBlock>
          <ResultBlock label="Video concept">{result.concept}</ResultBlock>
          <ResultBlock label="Video instructions preview">{result.instructions}</ResultBlock>
          <ResultBlock label="Caption">
            <p>{result.caption}</p>
            <p className="mt-2 font-medium text-pulse-soft">{result.hashtags.join(" ")}</p>
          </ResultBlock>
          <ResultBlock label="Call to action">{result.callToAction}</ResultBlock>
          <ResultBlock label="Suggested posting note">{result.postingNote}</ResultBlock>
        </div>
        <div className="mx-auto w-full max-w-[210px] space-y-3">
          <VideoPlaceholder title={result.title} gradient="from-pulse/30 via-charcoal to-night" />
          {photoUrl && (
            <figure className="rounded-xl border border-seam bg-surface p-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photoUrl}
                alt="Your product photo, kept on your device"
                className="max-h-32 w-full rounded-lg object-contain"
              />
              <figcaption className="mt-1.5 text-center text-xs text-fog">
                Your photo — never uploaded in this demo
              </figcaption>
            </figure>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 border-t border-seam pt-6 sm:flex-row sm:flex-wrap">
        <Button
          variant="secondary"
          className="w-full sm:w-auto"
          onClick={() => copy(result.caption, "Caption copied to your clipboard.")}
        >
          <Copy className="h-5 w-5" aria-hidden="true" />
          Copy Caption
        </Button>
        <Button
          variant="secondary"
          className="w-full sm:w-auto"
          onClick={() => copy(result.hashtags.join(" "), "Hashtags copied to your clipboard.")}
        >
          <Copy className="h-5 w-5" aria-hidden="true" />
          Copy Hashtags
        </Button>
        <Button
          variant="secondary"
          className="w-full sm:w-auto"
          onClick={() =>
            showToast("Project saving will be added when accounts are connected.", "info")
          }
        >
          <Save className="h-5 w-5" aria-hidden="true" />
          Save Project
        </Button>
        <Button variant="ghost" className="w-full sm:w-auto" onClick={onStartOver}>
          <RotateCcw className="h-5 w-5" aria-hidden="true" />
          Start Over
        </Button>
      </div>
    </div>
  );
}
