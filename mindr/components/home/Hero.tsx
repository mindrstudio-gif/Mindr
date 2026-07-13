"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Timer } from "lucide-react";
import Button from "@/components/ui/Button";
import DemoLabel from "@/components/ui/DemoLabel";
import MindRMascot from "@/components/mascot/MindRMascot";
import VideoPlaceholder from "@/components/ui/VideoPlaceholder";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const enter = (delay: number) => ({
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 },
    animate: reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  });

  return (
    <section className="relative overflow-hidden">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-wrap items-center gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-24">
        <div>
          <motion.p
            {...enter(0)}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-seam bg-surface px-4 py-1.5 text-sm font-medium text-fog"
          >
            <span className="h-2 w-2 rounded-full bg-pulse" aria-hidden="true" />
            Where Logic Meets Imagination
          </motion.p>
          <motion.h1
            {...enter(0.08)}
            className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-snow sm:text-5xl lg:text-6xl"
          >
            Turn Your Business Idea Into a{" "}
            <span className="text-pulse">10-Second</span> Animated Advertisment.
          </motion.h1>
          <motion.p {...enter(0.16)} className="mt-6 max-w-xl text-lg leading-relaxed text-fog sm:text-xl">
            Tell MindR what you sell, who you want to reach, and what you want to
            promote. MindR creates the strategy, writes the video concept, and
            prepares a ready-to-post marketing video.
          </motion.p>
          <motion.div {...enter(0.24)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/create" size="lg" className="w-full sm:w-auto">
              Create My First Video
            </Button>
            <Button href="/how-it-works" variant="secondary" size="lg" className="w-full sm:w-auto">
              See How It Works
            </Button>
          </motion.div>
          <motion.p {...enter(0.32)} className="mt-5 text-fog">
            Built for Instagram Reels, TikTok, and YouTube Shorts.
          </motion.p>
        </div>

        {/* Dashboard preview */}
        <motion.div {...enter(0.2)} className="relative mx-auto w-full max-w-md">
          <div className="absolute -left-6 -top-10 z-10 sm:-left-10">
            <MindRMascot
              state="idle"
              size={92}
              message="Let's create something for your business."
              bubblePosition="top"
            />
          </div>
          <div className="rounded-3xl border border-seam bg-charcoal/90 p-5 shadow-lift backdrop-blur sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <DemoLabel />
              <span className="inline-flex items-center gap-1 rounded-full bg-pulse/10 px-2.5 py-1 text-xs font-bold text-pulse-soft">
                <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                10 seconds
              </span>
            </div>
            <div className="grid grid-cols-[1fr_auto] gap-4">
              <dl className="space-y-3 text-sm">
                <div className="rounded-xl border border-seam bg-surface p-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-fog">Business</dt>
                  <dd className="mt-0.5 font-semibold text-snow">North Star Coffee</dd>
                </div>
                <div className="rounded-xl border border-seam bg-surface p-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-fog">Campaign goal</dt>
                  <dd className="mt-0.5 font-semibold text-snow">Bring more customers in</dd>
                </div>
                <div className="rounded-xl border border-seam bg-surface p-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-fog">Style</dt>
                  <dd className="mt-0.5 font-semibold text-snow">Cinematic</dd>
                </div>
                <div className="rounded-xl border border-seam bg-surface p-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-fog">Video status</dt>
                  <dd className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-mint">
                    <span className="h-2 w-2 rounded-full bg-mint" aria-hidden="true" />
                    Ready to review
                  </dd>
                </div>
              </dl>
              <VideoPlaceholder
                title="The Golden Hour Latte"
                gradient="from-amber/40 via-ember/25 to-night"
                showDemoLabel={false}
                className="w-[118px] shrink-0 sm:w-[132px]"
              />
            </div>
            <div className="mt-4 rounded-xl border border-seam bg-surface p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-fog">Caption preview</p>
              <p className="mt-1 text-sm leading-relaxed text-snow/90">
                Slow mornings deserve something special. Our caramel latte is here. ☕
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
