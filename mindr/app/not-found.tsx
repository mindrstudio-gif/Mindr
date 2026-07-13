import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 sm:px-6">
      <EmptyState
        title="This page could not be found."
        description="The link may be old, or the page may not exist yet. Everything important is one click away."
        message="Let's get you back on track."
        action={<Button href="/">Back to Home</Button>}
      />
    </div>
  );
}
