import { Play } from "lucide-react";
import DemoLabel from "./DemoLabel";

interface VideoPlaceholderProps {
  title?: string;
  /** Tailwind gradient stops, e.g. "from-pulse/40 via-surface to-night" */
  gradient?: string;
  showDemoLabel?: boolean;
  className?: string;
}

/** A 9:16 vertical video frame used wherever a future video will appear. */
export default function VideoPlaceholder({
  title = "10-second vertical video",
  gradient = "from-pulse/30 via-charcoal to-night",
  showDemoLabel = true,
  className = "",
}: VideoPlaceholderProps) {
  return (
    <div
      className={`frame-9x16 relative overflow-hidden rounded-2xl border border-seam bg-gradient-to-br ${gradient} ${className}`}
      role="img"
      aria-label={`${title} — demonstration placeholder, not a real video`}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-seam-strong bg-night/60 backdrop-blur">
          <Play className="ml-0.5 h-6 w-6 text-snow" aria-hidden="true" />
        </span>
        <p className="text-sm font-medium text-snow/90">{title}</p>
        <span className="rounded-full bg-night/70 px-2.5 py-0.5 text-xs font-semibold text-pulse-soft">
          0:10 · 9:16
        </span>
      </div>
      {showDemoLabel && (
        <div className="absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-night/90 to-transparent p-3">
          <DemoLabel text="Demo Preview" />
        </div>
      )}
    </div>
  );
}
