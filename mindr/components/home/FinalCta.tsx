import Button from "@/components/ui/Button";
import MindRMascot from "@/components/mascot/MindRMascot";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-pulse/10 blur-3xl"
      />
      <div className="relative mx-auto flex max-w-2xl flex-col items-center px-4 text-center sm:px-6">
        <MindRMascot
          state="success"
          size={104}
          message="Your demo campaign is one idea away."
        />
        <h2 className="mt-6 font-display text-3xl font-bold leading-tight text-snow sm:text-4xl">
          Your Next Marketing Video Starts With One Simple Idea.
        </h2>
        <p className="mt-4 text-lg text-fog">
          Tell MindR what you want to promote and see how your campaign could come
          together.
        </p>
        <Button href="/create" size="lg" className="mt-8 w-full sm:w-auto">
          Create My Video
        </Button>
      </div>
    </section>
  );
}
