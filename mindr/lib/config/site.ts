export const site = {
  name: "MindR",
  tagline: "Where Logic Meets Imagination",
  promise: "Turn one business idea into a ready-to-post 10-second marketing video.",
  description:
    "Turn one business idea into a short-form marketing campaign with a 10-second video, strategy, caption, hashtags, and posting recommendation.",
  platforms: ["Instagram Reels", "TikTok", "YouTube Shorts"] as const,
  nav: [
    { label: "Home", href: "/" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Examples", href: "/examples" },
    { label: "Pricing", href: "/pricing" },
    { label: "Help", href: "/help" },
  ],
  year: new Date().getFullYear(),
} as const;

export type Platform = (typeof site.platforms)[number];
