"use client";

import { useEffect, useState } from "react";
import { Copy, Download, RotateCcw } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import DemoLabel from "@/components/ui/DemoLabel";
import ProgressBar from "@/components/ui/ProgressBar";
import PlatformBadge from "@/components/ui/PlatformBadge";
import VideoPlaceholder from "@/components/ui/VideoPlaceholder";
import MindRMascot, { type MascotState } from "@/components/mascot/MindRMascot";
import { useToast } from "@/components/ui/Toast";

const stages = [
  "Learning about the business",
  "Choosing the best marketing angle",
  "Writing the 10-second video concept",
  "Preparing the video instructions",
  "Creating the social caption",
  "Completing the campaign package",
] as const;

const STAGE_MS = 1400;

type Phase = "ready" | "running" | "done";

const result = {
  title: "The Golden Hour Latte",
  strategy:
    "Position the new caramel latte as a small daily reward for busy young professionals. Warm, cinematic morning light makes the shop feel like a calm start to the day.",
  concept:
    "Steam rises from a fresh caramel latte in soft golden light. Caramel drizzles in slow motion. A smiling barista slides the cup across the counter, and the North Star Coffee logo glows on the final frame.",
  caption:
    "Slow mornings deserve something special. Our new caramel latte is here — warm, golden, and waiting for you at North Star Coffee. ☕",
  hashtags: ["#CaramelLatte", "#NorthStarCoffee", "#SupportLocal", "#CoffeeBreak"],
  platform: "Instagram Reels" as const,
};

export default function InteractiveDemo() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [stage, setStage] = useState(0);
  const showToast = useToast();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (phase !== "running") return;
    if (stage >= stages.length) {
      setPhase("done");
      return;
    }
    const timer = window.setTimeout(() => setStage((s) => s + 1), STAGE_MS);
    return () => window.clearTimeout(timer);
  }, [phase, stage]);

  const start = () => {
    setStage(0);
    setPhase("running");
  };

  const reset = () => {
    setStage(0);
    setPhase("ready");
  };

  const mascotState: MascotState =
    phase === "done" ? "success" : phase === "running" ? (stage < 3 ? "thinking" : "generating") : "idle";

  const progress = phase === "done" ? 100 : (stage / stages.length) * 100;

  const fade = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0 },
    transition: { duration: 0.35, ease: "easeOut" as const },
  };

  return (
    <section className="bg-charcoal py-20">
      <div className="mx-auto max-w-wrap px-4 sm:px-6">
        <SectionHeading
          eyebrow="See It in Action"
          title="Watch MindR Plan a Campaign for a Real Kind of Business."
          lead="Meet North Star Coffee — a local luxury coffee shop promoting its new caramel latte to young professionals nearby. Goal: bring more customers into the shop. Style: cinematic."
        />

        <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-seam bg-surface p-6 shadow-card sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <DemoLabel text="Simulated Demonstration" />
            <PlatformBadge platform={result.platform} />
          </div>

          <AnimatePresence mode="wait">
            {phase === "ready" && (
              <motion.div key="ready" {...fade} className="flex flex-col items-center gap-6 py-6 text-center">
                <MindRMascot
                  state="idle"
                  size={110}
                  message="Press the button and I'll plan this campaign step by step."
                />
                <dl className="grid w-full gap-3 text-left sm:grid-cols-2">
                  {[
                    ["Business", "North Star Coffee"],
                    ["Product", "New caramel latte"],
                    ["Audience", "Young professionals nearby"],
                    ["Style", "Cinematic"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-xl border border-seam bg-charcoal p-3.5">
                      <dt className="text-xs font-semibold uppercase tracking-wide text-fog">{label}</dt>
                      <dd className="mt-0.5 font-semibold text-snow">{value}</dd>
                    </div>
                  ))}
                </dl>
                <Button onClick={start} size="lg" className="w-full sm:w-auto">
                  Show Me How MindR Works
                </Button>
              </motion.div>
            )}

            {phase === "running" && (
              <motion.div key="running" {...fade} className="flex flex-col items-center gap-6 py-8 text-center">
                <MindRMascot
                  state={mascotState}
                  size={110}
                  message={stage < stages.length ? `${stages[stage]}…` : "Almost there…"}
                />
                <ProgressBar
                  value={progress}
                  label="Demo campaign progress"
                  className="w-full max-w-md"
                />
                <p aria-live="polite" className="text-lg font-medium text-fog">
                  Step {Math.min(stage + 1, stages.length)} of {stages.length}:{" "}
                  <span className="text-snow">{stages[Math.min(stage, stages.length - 1)]}</span>
                </p>
              </motion.div>
            )}

            {phase === "done" && (
              <motion.div key="done" {...fade}>
                <div className="mb-5 flex flex-col items-center gap-3 text-center">
                  <MindRMascot state="success" size={96} message="Your demo campaign is ready." />
                  <DemoLabel text="Demo Campaign — No Live Video Was Generated" />
                </div>
                <div className="grid gap-6 md:grid-cols-[1fr_200px]">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-snow">{result.title}</h3>
                      <p className="mt-1 text-sm font-medium text-fog">
                        Recommended platform: {result.platform}
                      </p>
                    </div>
                    <div className="rounded-xl border border-seam bg-charcoal p-4">
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-pulse">Strategy</h4>
                      <p className="mt-1.5 leading-relaxed text-snow/90">{result.strategy}</p>
                    </div>
                    <div className="rounded-xl border border-seam bg-charcoal p-4">
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-pulse">Video concept</h4>
                      <p className="mt-1.5 leading-relaxed text-snow/90">{result.concept}</p>
                    </div>
                    <div className="rounded-xl border border-seam bg-charcoal p-4">
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-pulse">Caption</h4>
                      <p className="mt-1.5 leading-relaxed text-snow/90">{result.caption}</p>
                      <p className="mt-2 font-medium text-pulse-soft">{result.hashtags.join(" ")}</p>
                    </div>
                  </div>
                  <div className="mx-auto w-full max-w-[200px]">
                    <VideoPlaceholder title={result.title} gradient="from-amber/40 via-ember/25 to-night" />
                  </div>
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button href="/create" className="w-full sm:w-auto">
                    Create My Own
                  </Button>
                  <Button
                    variant="secondary"
                    className="w-full sm:w-auto"
                    onClick={() => {
                      showToast("Caption copied — a small taste of the real product.", "info");
                      void navigator.clipboard?.writeText(result.caption).catch(() => undefined);
                    }}
                  >
                    <Copy className="h-5 w-5" aria-hidden="true" />
                    Copy Caption
                  </Button>
                  <Button
                    variant="secondary"
                    className="w-full sm:w-auto"
                    disabled
                    title="Downloads arrive with the complete product"
                  >
                    <Download className="h-5 w-5" aria-hidden="true" />
                    Download (Demo Only)
                  </Button>
                  <Button variant="ghost" className="w-full sm:w-auto" onClick={reset}>
                    <RotateCcw className="h-5 w-5" aria-hidden="true" />
                    Replay Demo
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
