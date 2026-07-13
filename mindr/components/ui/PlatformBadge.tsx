import { Clapperboard, Music2, Youtube } from "lucide-react";

const icons = {
  "Instagram Reels": Clapperboard,
  TikTok: Music2,
  "YouTube Shorts": Youtube,
} as const;

export default function PlatformBadge({
  platform,
}: {
  platform: keyof typeof icons;
}) {
  const Icon = icons[platform];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-seam bg-surface px-3 py-1 text-sm font-medium text-fog">
      <Icon className="h-4 w-4 text-pulse" aria-hidden="true" />
      {platform}
    </span>
  );
}
