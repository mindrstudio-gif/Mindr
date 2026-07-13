import { Clapperboard, Compass, FileText, Hash, MessageSquareText, Send } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import BenefitCard from "@/components/cards/BenefitCard";

const benefits = [
  {
    icon: Clapperboard,
    title: "10-Second Marketing Video",
    description: "A short vertical video created for social media.",
  },
  {
    icon: Compass,
    title: "Marketing Strategy",
    description: "A clear explanation of the campaign's main message and purpose.",
  },
  {
    icon: FileText,
    title: "Video Concept",
    description: "A simple breakdown of what happens in the video.",
  },
  {
    icon: MessageSquareText,
    title: "Social Caption",
    description: "Ready-to-use writing for the post.",
  },
  {
    icon: Hash,
    title: "Hashtags",
    description: "Relevant hashtags based on the business and campaign.",
  },
  {
    icon: Send,
    title: "Posting Recommendation",
    description: "A suggestion for where and how to publish the video.",
  },
];

export default function WhatYouReceive() {
  return (
    <section className="bg-charcoal py-20">
      <div className="mx-auto max-w-wrap px-4 sm:px-6">
        <SectionHeading
          eyebrow="What You Receive"
          title="Every Campaign Comes as a Complete Package."
          lead="Not just a video — everything you need to post with confidence."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <BenefitCard key={benefit.title} {...benefit} />
          ))}
        </div>
      </div>
    </section>
  );
}
