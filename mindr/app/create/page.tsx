import type { Metadata } from "next";
import CreateWizard from "@/components/wizard/CreateWizard";

export const metadata: Metadata = {
  title: "Create Your Video",
  description:
    "Answer a few friendly questions and watch MindR build a demo marketing campaign with a 10-second video concept, caption, and hashtags.",
};

export default function CreatePage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <CreateWizard />
      </div>
    </section>
  );
}
