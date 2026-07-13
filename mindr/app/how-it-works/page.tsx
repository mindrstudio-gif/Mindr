import type { Metadata } from "next";
import { ArrowDown, ArrowRight, Download, Lightbulb, MessageCircleQuestion, Store } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import MindRMascot from "@/components/mascot/MindRMascot";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "From business idea to marketing video in four simple steps. See how MindR plans your campaign and prepares a 10-second video.",
};

const steps = [
  {
    icon: Store,
    title: "Create your business profile",
    body: "Tell MindR your business name, what you sell, and who your customers are. Plain answers are all it needs.",
    mascotSays: "Tell me what your business sells.",
  },
  {
    icon: Lightbulb,
    title: "Tell MindR what you want to promote",
    body: "A new product, a sale, an event — choose your goal and how the video should feel.",
    mascotSays: "I'm planning your campaign.",
  },
  {
    icon: MessageCircleQuestion,
    title: "Review the strategy and video idea",
    body: "MindR writes the campaign strategy and the 10-second video concept. You approve it before anything is created.",
    mascotSays: "I'm writing your video idea.",
  },
  {
    icon: Download,
    title: "Generate and download the 10-second video",
    body: "Receive your finished vertical video with the caption, hashtags, and a posting recommendation.",
    mascotSays: "Your marketing package is ready.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="relative overflow-hidden py-20">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-wrap px-4 text-center sm:px-6">
          <MindRMascot
            state="listening"
            size={100}
            message="I'll walk you through it."
            className="mb-6"
          />
          <SectionHeading
            as="h1"
            eyebrow="How It Works"
            title="From Business Idea to Marketing Video in Four Simple Steps."
            lead="You answer friendly questions. MindR handles the strategy, the writing, and the video."
          />
        </div>
      </section>

      {/* Visual flow diagram */}
      <Reveal>
        <section aria-label="The four steps" className="bg-charcoal py-20">
          <div className="mx-auto max-w-wrap px-4 sm:px-6">
            <ol className="grid list-none gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-stretch">
              {steps.map((step, i) => (
                <li key={step.title} className="contents">
                  <div className="flex flex-col rounded-2xl border border-seam bg-surface p-6 shadow-card">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-pulse text-xl font-bold text-night">
                        {i + 1}
                      </span>
                      <step.icon className="h-6 w-6 text-pulse" aria-hidden="true" />
                    </div>
                    <h2 className="font-display text-xl font-bold text-snow">{step.title}</h2>
                    <p className="mt-2 flex-1 leading-relaxed text-fog">{step.body}</p>
                    <p className="mt-4 rounded-xl border border-seam bg-charcoal px-3.5 py-2.5 text-sm font-medium italic text-pulse-soft">
                      MindR: &ldquo;{step.mascotSays}&rdquo;
                    </p>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="flex items-center justify-center" aria-hidden="true">
                      <ArrowRight className="hidden h-7 w-7 text-pulse/60 lg:block" />
                      <ArrowDown className="h-7 w-7 text-pulse/60 lg:hidden" />
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="py-20">
          <div className="mx-auto grid max-w-wrap items-center gap-12 px-4 sm:px-6 lg:grid-cols-[auto_1fr]">
            <MindRMascot state="idle" size={130} className="mx-auto" />
            <div>
              <SectionHeading
                align="left"
                eyebrow="No Experience Needed"
                title="You Do Not Need Marketing Experience."
                lead="MindR asks plain-language questions — what you sell, who you want to reach, and what you want to happen — and handles the campaign planning for you. If you can describe your business to a friend, you can use MindR."
              />
              <div className="mt-8">
                <Button href="/create" size="lg">
                  Try the Guided Demo
                </Button>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-charcoal py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Behind the Scenes"
              title="What Happens When Your Video Is Created."
            />
            <div className="mt-10 rounded-2xl border border-seam bg-surface p-7">
              <p className="text-lg leading-relaxed text-snow/90">
                MindR turns your campaign idea into detailed video instructions and sends
                them securely to its integrated video-generation system. When the video is
                complete, it appears inside your MindR account.
              </p>
              <p className="mt-5 leading-relaxed text-fog">
                You never see the technical side. Your job is to describe your business;
                MindR&apos;s job is everything else.
              </p>
            </div>
            <p className="mt-6 text-center text-sm text-fog/80">
              MindR uses third-party technology services behind the scenes. The specific
              services may change as the platform improves.
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="py-20 text-center">
          <div className="mx-auto max-w-2xl px-4 sm:px-6">
            <SectionHeading
              title="Ready to See Your Own Campaign?"
              lead="The guided demo takes about two minutes and asks only simple questions."
            />
            <div className="mt-8">
              <Button href="/create" size="lg">
                Create My First Video
              </Button>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}
