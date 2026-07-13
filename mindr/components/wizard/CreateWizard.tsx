"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ImagePlus, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  audienceOptions,
  goalOptions,
  loadingStages,
  styleOptions,
} from "@/lib/config/wizard";
import SelectCard from "@/components/cards/SelectCard";
import Button from "@/components/ui/Button";
import DemoLabel from "@/components/ui/DemoLabel";
import ProgressBar from "@/components/ui/ProgressBar";
import MindRMascot, { type MascotState } from "@/components/mascot/MindRMascot";
import { buildDemoCampaign, type WizardAnswers } from "./buildCampaign";
import DemoResult from "./DemoResult";

type Phase = "questions" | "review" | "loading" | "result";

const TOTAL_STEPS = 7;
const STAGE_MS = 1300;

const inputClass =
  "min-h-[56px] w-full rounded-xl border border-seam bg-surface px-4 text-lg text-snow placeholder:text-fog/60";

export default function CreateWizard() {
  const reduceMotion = useReducedMotion();

  const [phase, setPhase] = useState<Phase>("questions");
  const [step, setStep] = useState(1);
  const [stage, setStage] = useState(0);

  const [business, setBusiness] = useState("");
  const [sells, setSells] = useState("");
  const [promote, setPromote] = useState("");
  const [audience, setAudience] = useState("");
  const [audienceOther, setAudienceOther] = useState("");
  const [goal, setGoal] = useState("");
  const [style, setStyle] = useState("");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState("");

  const headingRef = useRef<HTMLHeadingElement>(null);

  // Move keyboard/screen-reader focus to the question when steps change.
  useEffect(() => {
    headingRef.current?.focus();
  }, [step, phase]);

  // Advance the simulated loading stages.
  useEffect(() => {
    if (phase !== "loading") return;
    if (stage >= loadingStages.length) {
      setPhase("result");
      return;
    }
    const timer = window.setTimeout(() => setStage((s) => s + 1), STAGE_MS);
    return () => window.clearTimeout(timer);
  }, [phase, stage]);

  // Release the local photo preview when it changes or on unmount.
  useEffect(() => {
    return () => {
      if (photoUrl) URL.revokeObjectURL(photoUrl);
    };
  }, [photoUrl]);

  const resolvedAudience =
    audience === "Other" ? audienceOther.trim() || "your chosen audience" : audience;

  const answers: WizardAnswers = useMemo(
    () => ({
      business: business.trim() || "your business",
      sells: sells.trim(),
      promote: promote.trim() || "your product",
      audience: resolvedAudience,
      goal,
      style,
      photoAdded: photoUrl !== null,
    }),
    [business, sells, promote, resolvedAudience, goal, style, photoUrl]
  );

  const result = useMemo(() => buildDemoCampaign(answers), [answers]);

  const canContinue = (() => {
    switch (step) {
      case 1:
        return business.trim().length > 0;
      case 2:
        return sells.trim().length > 0;
      case 3:
        return promote.trim().length > 0;
      case 4:
        return audience !== "" && (audience !== "Other" || audienceOther.trim().length > 0);
      case 5:
        return goal !== "";
      case 6:
        return style !== "";
      case 7:
        return true; // the photo is optional
      default:
        return false;
    }
  })();

  const next = () => {
    if (step < TOTAL_STEPS) setStep(step + 1);
    else setPhase("review");
  };

  const back = () => {
    if (phase === "review") {
      setPhase("questions");
      return;
    }
    if (step > 1) setStep(step - 1);
  };

  const startGeneration = () => {
    setStage(0);
    setPhase("loading");
  };

  const startOver = () => {
    setBusiness("");
    setSells("");
    setPromote("");
    setAudience("");
    setAudienceOther("");
    setGoal("");
    setStyle("");
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(null);
    setPhotoName("");
    setStage(0);
    setStep(1);
    setPhase("questions");
  };

  const handlePhoto = (file: File | undefined) => {
    if (!file) return;
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(URL.createObjectURL(file));
    setPhotoName(file.name);
  };

  const removePhoto = () => {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(null);
    setPhotoName("");
  };

  const mascotState: MascotState =
    phase === "loading"
      ? stage < 3
        ? "thinking"
        : "generating"
      : phase === "result"
        ? "success"
        : "listening";

  const mascotMessage = (() => {
    if (phase === "loading") return "I'm building your campaign.";
    if (phase === "result") return "Your demo campaign is ready.";
    if (phase === "review") return "I have enough information to build your campaign.";
    switch (step) {
      case 1:
        return "Tell me what your business is called.";
      case 2:
        return "Tell me what your business sells.";
      case 3:
        return "What should this video promote?";
      case 4:
        return "Who should see it?";
      case 5:
        return "What should it help you do?";
      case 6:
        return "How should it feel?";
      case 7:
        return "A photo helps, but it's optional.";
      default:
        return undefined;
    }
  })();

  const slide = {
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, x: 28 },
    animate: reduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 },
    exit: reduceMotion ? { opacity: 0 } : { opacity: 0, x: -28 },
    transition: { duration: 0.3, ease: "easeOut" as const },
  };

  const questionHeading = (text: string, hint?: string) => (
    <div className="mb-6">
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-2xl font-bold text-snow outline-none sm:text-3xl"
      >
        {text}
      </h2>
      {hint && <p className="mt-2 text-fog">{hint}</p>}
    </div>
  );

  return (
    <div>
      {/* Mascot + progress header */}
      <div className="mb-6 flex flex-col items-center gap-4 text-center">
        <MindRMascot state={mascotState} size={92} message={mascotMessage} />
        {(phase === "questions" || phase === "review") && (
          <div className="w-full max-w-md">
            <p className="mb-2 font-medium text-fog" aria-live="polite">
              {phase === "review"
                ? "Final step: review your answers"
                : `Question ${step} of ${TOTAL_STEPS}`}
            </p>
            <ProgressBar
              value={phase === "review" ? 100 : (step / (TOTAL_STEPS + 1)) * 100}
              label="Your progress through the guided questions"
            />
          </div>
        )}
      </div>

      <div className="rounded-3xl border border-seam bg-charcoal p-6 shadow-card sm:p-8">
        <AnimatePresence mode="wait">
          {/* ---------------- Questions ---------------- */}
          {phase === "questions" && (
            <motion.div key={`step-${step}`} {...slide}>
              {step === 1 && (
                <>
                  {questionHeading(
                    "What is your business called?",
                    "Example: North Star Coffee"
                  )}
                  <label htmlFor="wiz-business" className="sr-only">
                    Business name
                  </label>
                  <input
                    id="wiz-business"
                    type="text"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder="Your business name"
                    className={inputClass}
                  />
                </>
              )}

              {step === 2 && (
                <>
                  {questionHeading(
                    "What does your business sell?",
                    "Example: We sell premium coffee, pastries, and seasonal drinks."
                  )}
                  <label htmlFor="wiz-sells" className="sr-only">
                    What your business sells
                  </label>
                  <textarea
                    id="wiz-sells"
                    value={sells}
                    onChange={(e) => setSells(e.target.value)}
                    placeholder="Describe it the way you would to a friend"
                    rows={4}
                    className="w-full rounded-xl border border-seam bg-surface p-4 text-lg text-snow placeholder:text-fog/60"
                  />
                </>
              )}

              {step === 3 && (
                <>
                  {questionHeading(
                    "What do you want to promote?",
                    "Example: Our new caramel latte."
                  )}
                  <label htmlFor="wiz-promote" className="sr-only">
                    What you want to promote
                  </label>
                  <input
                    id="wiz-promote"
                    type="text"
                    value={promote}
                    onChange={(e) => setPromote(e.target.value)}
                    placeholder="One product, offer, or event"
                    className={inputClass}
                  />
                </>
              )}

              {step === 4 && (
                <>
                  {questionHeading("Who should see this video?")}
                  <div className="grid gap-3 sm:grid-cols-2">
                    {audienceOptions.map((option) => (
                      <SelectCard
                        key={option.id}
                        label={option.label}
                        hint={option.hint}
                        selected={audience === option.label}
                        onSelect={() => setAudience(option.label)}
                      />
                    ))}
                  </div>
                  {audience === "Other" && (
                    <div className="mt-4">
                      <label htmlFor="wiz-audience-other" className="mb-1.5 block font-semibold text-snow">
                        Describe your audience
                      </label>
                      <input
                        id="wiz-audience-other"
                        type="text"
                        value={audienceOther}
                        onChange={(e) => setAudienceOther(e.target.value)}
                        placeholder="Example: Dog owners in my neighborhood"
                        className={inputClass}
                      />
                    </div>
                  )}
                </>
              )}

              {step === 5 && (
                <>
                  {questionHeading("What should the video help you do?")}
                  <div className="grid gap-3 sm:grid-cols-2">
                    {goalOptions.map((option) => (
                      <SelectCard
                        key={option.id}
                        label={option.label}
                        hint={option.hint}
                        selected={goal === option.label}
                        onSelect={() => setGoal(option.label)}
                      />
                    ))}
                  </div>
                </>
              )}

              {step === 6 && (
                <>
                  {questionHeading("How should the video feel?")}
                  <div className="grid gap-3 sm:grid-cols-2">
                    {styleOptions.map((option) => (
                      <SelectCard
                        key={option.id}
                        label={option.label}
                        hint={option.hint}
                        selected={style === option.label}
                        onSelect={() => setStyle(option.label)}
                      />
                    ))}
                  </div>
                </>
              )}

              {step === 7 && (
                <>
                  {questionHeading(
                    "Would you like to add a product photo?",
                    "The photo stays on your device in this demonstration — nothing is uploaded."
                  )}
                  {photoUrl ? (
                    <div className="flex flex-col items-center gap-4">
                      {/* Local-only preview of the visitor's chosen file */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photoUrl}
                        alt={`Preview of your photo, ${photoName}`}
                        className="max-h-64 rounded-2xl border border-seam object-contain"
                      />
                      <Button variant="secondary" onClick={removePhoto}>
                        <X className="h-5 w-5" aria-hidden="true" />
                        Remove Photo
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <label className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-pulse px-7 text-lg font-semibold text-night transition-colors hover:bg-pulse-soft focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-[3px] focus-within:outline-pulse sm:w-auto">
                        <ImagePlus className="h-5 w-5" aria-hidden="true" />
                        Add a Product Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => handlePhoto(e.target.files?.[0])}
                        />
                      </label>
                      <Button variant="secondary" size="lg" className="w-full sm:w-auto" onClick={next}>
                        Skip This Step
                      </Button>
                    </div>
                  )}
                </>
              )}

              {/* Wizard navigation */}
              <div className="mt-8 flex flex-col-reverse gap-3 border-t border-seam pt-6 sm:flex-row sm:justify-between">
                <Button variant="ghost" onClick={back} disabled={step === 1} className="w-full sm:w-auto">
                  <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                  Back
                </Button>
                <Button onClick={next} disabled={!canContinue} className="w-full sm:w-auto">
                  {step === TOTAL_STEPS ? "Review My Answers" : "Next"}
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* ---------------- Review ---------------- */}
          {phase === "review" && (
            <motion.div key="review" {...slide}>
              {questionHeading("Review your campaign details", "You can go back and change anything.")}
              <dl className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Business", business],
                  ["Product", promote],
                  ["Audience", resolvedAudience],
                  ["Goal", goal],
                  ["Style", style],
                  ["Video length", "10 seconds"],
                  ["Video format", "Vertical (9:16)"],
                  ["Creation method", "AI-generated"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-seam bg-surface p-4">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-fog">{label}</dt>
                    <dd className="mt-0.5 text-lg font-semibold text-snow">{value}</dd>
                  </div>
                ))}
                {photoUrl && (
                  <div className="rounded-xl border border-seam bg-surface p-4 sm:col-span-2">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-fog">Product photo</dt>
                    <dd className="mt-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photoUrl}
                        alt={`Your product photo, ${photoName}`}
                        className="max-h-40 rounded-xl border border-seam object-contain"
                      />
                    </dd>
                  </div>
                )}
              </dl>
              <div className="mt-8 flex flex-col-reverse gap-3 border-t border-seam pt-6 sm:flex-row sm:justify-between">
                <Button variant="ghost" onClick={back} className="w-full sm:w-auto">
                  <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                  Back
                </Button>
                <Button onClick={startGeneration} size="lg" className="w-full sm:w-auto">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                  Create My Demo Campaign
                </Button>
              </div>
            </motion.div>
          )}

          {/* ---------------- Simulated loading ---------------- */}
          {phase === "loading" && (
            <motion.div key="loading" {...slide} className="flex flex-col items-center gap-6 py-10 text-center">
              <MindRMascot
                state={stage < 3 ? "thinking" : "generating"}
                size={116}
                message={
                  stage < loadingStages.length ? `${loadingStages[stage]}…` : "Almost there…"
                }
              />
              <ProgressBar
                value={Math.min((stage / loadingStages.length) * 100, 100)}
                label="Demo campaign creation progress"
                className="w-full max-w-md"
              />
              <p aria-live="polite" className="text-lg font-medium text-snow">
                {loadingStages[Math.min(stage, loadingStages.length - 1)]}
              </p>
              <DemoLabel text="This is a simulated demonstration. No live video is being generated." />
            </motion.div>
          )}

          {/* ---------------- Result ---------------- */}
          {phase === "result" && (
            <motion.div key="result" {...slide}>
              <DemoResult result={result} photoUrl={photoUrl} onStartOver={startOver} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
