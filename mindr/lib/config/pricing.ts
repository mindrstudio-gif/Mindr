/**
 * Single source of truth for all pricing shown anywhere on the site.
 * Placeholder pricing — clearly marked "subject to change" wherever rendered.
 */

export interface PricingPlan {
  id: string;
  name: string;
  audience: string;
  monthlyPrice: number;
  credits: number;
  features: string[];
  recommended?: boolean;
}

export interface CreditBundle {
  id: string;
  name: string;
  price: number;
  credits: number;
  note: string;
}

export const pricingDisclaimer =
  "Placeholder pricing — plans and prices may change before launch.";

export const creditExplanation =
  "One successful video generation will use one credit.";

export const creditPolicies = [
  "A successful video generation uses one credit.",
  "Choosing to regenerate a completed video uses another credit.",
  "A technical failure should automatically return the credit.",
  "All videos are exactly 10 seconds in the first version of MindR.",
  "MindR may use third-party technology providers to create videos and related content.",
] as const;

export const plans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    audience: "For trying MindR.",
    monthlyPrice: 19,
    credits: 5,
    features: [
      "5 video credits each month",
      "One business profile",
      "Campaign strategy with every video",
      "Video concept written for you",
      "Caption and hashtags included",
    ],
  },
  {
    id: "creator",
    name: "Creator",
    audience: "For active business owners.",
    monthlyPrice: 49,
    credits: 20,
    recommended: true,
    features: [
      "20 video credits each month",
      "Multiple saved campaigns",
      "Up to 3 business profiles",
      "Regenerate videos you want to improve",
      "Saved project history",
    ],
  },
  {
    id: "business",
    name: "Business",
    audience: "For businesses creating content regularly.",
    monthlyPrice: 99,
    credits: 50,
    features: [
      "50 video credits each month",
      "Extra storage for finished videos",
      "Priority processing when it launches",
      "Up to 10 business profiles",
      "Ready for teams in a future update",
    ],
  },
];

export const creditBundles: CreditBundle[] = [
  {
    id: "bundle-small",
    name: "Small Bundle",
    price: 25,
    credits: 5,
    note: "A simple way to try a few campaigns.",
  },
  {
    id: "bundle-medium",
    name: "Medium Bundle",
    price: 45,
    credits: 10,
    note: "Good for a month of steady posting.",
  },
  {
    id: "bundle-large",
    name: "Large Bundle",
    price: 80,
    credits: 20,
    note: "The best value for regular campaigns.",
  },
];

export interface ComparisonRow {
  feature: string;
  starter: string;
  creator: string;
  business: string;
}

export const comparisonRows: ComparisonRow[] = [
  { feature: "Video credits each month", starter: "5", creator: "20", business: "50" },
  { feature: "Business profiles", starter: "1", creator: "3", business: "10" },
  { feature: "Campaign strategy", starter: "Included", creator: "Included", business: "Included" },
  { feature: "Caption and hashtags", starter: "Included", creator: "Included", business: "Included" },
  { feature: "Regenerate finished videos", starter: "—", creator: "Included", business: "Included" },
  { feature: "Saved project history", starter: "—", creator: "Included", business: "Included" },
  { feature: "Extra video storage", starter: "—", creator: "—", business: "Included" },
  { feature: "Priority processing (planned)", starter: "—", creator: "—", business: "Included" },
];

export const pricingFaqs = [
  {
    question: "What is a credit?",
    answer:
      "A credit is what MindR uses to create one video. One successful video generation uses one credit. Your strategy, caption, and hashtags are included with the video.",
  },
  {
    question: "What happens if a video fails to generate?",
    answer:
      "If a technical failure stops your video from being created, the credit should automatically return to your account. You only spend credits on videos that finish successfully.",
  },
  {
    question: "Can I regenerate a video I do not like?",
    answer:
      "Yes. Choosing to regenerate a completed video uses another credit, because a new video is created. You can adjust your answers first so the new version is closer to what you want.",
  },
  {
    question: "Are all videos really 10 seconds?",
    answer:
      "Yes. All videos are exactly 10 seconds in the first version of MindR. This keeps every campaign focused and ready for Instagram Reels, TikTok, and YouTube Shorts.",
  },
  {
    question: "Can I buy this today?",
    answer:
      "Not yet. This page shows planned pricing so you know what to expect. Checkout will open in a later build phase, and prices may change before launch.",
  },
  {
    question: "Who creates the videos?",
    answer:
      "MindR may use third-party technology providers to create videos and related content. You always work inside MindR, and your finished video is delivered to you by MindR.",
  },
];
