/** Help center topics, FAQs, and articles. */

export interface HelpTopic {
  id: string;
  title: string;
  summary: string;
  icon: string; // lucide icon name key, mapped in the page component
}

export const helpTopics: HelpTopic[] = [
  { id: "first-video", title: "Creating Your First Video", summary: "A friendly walkthrough of the guided questions, from your business name to your finished demo campaign.", icon: "clapperboard" },
  { id: "style", title: "Choosing a Video Style", summary: "What cinematic, funny, luxury, and the other styles mean — and how to pick one that fits your business.", icon: "palette" },
  { id: "photo", title: "Adding a Product Photo", summary: "How to add a photo of your product so future videos can feature the real thing.", icon: "image" },
  { id: "credits", title: "Understanding Credits", summary: "How credits work: one successful video generation uses one credit.", icon: "coins" },
  { id: "download", title: "Downloading a Video", summary: "Where your finished video and marketing package will live once accounts are connected.", icon: "download" },
  { id: "failed", title: "Fixing a Failed Generation", summary: "What happens when something goes wrong, and how credits are returned after a technical failure.", icon: "wrench" },
  { id: "business-info", title: "Updating Business Information", summary: "How to change what MindR knows about your business, customers, and goals.", icon: "store" },
  { id: "account", title: "Account Help", summary: "Signing in, passwords, and account settings — coming with the next build phase.", icon: "user" },
  { id: "billing", title: "Billing Help", summary: "Plans, credit bundles, and payment questions for when checkout opens.", icon: "receipt" },
  { id: "contact", title: "Contact Support", summary: "Reach a real person when the answers here are not enough.", icon: "lifebuoy" },
];

export interface Faq {
  question: string;
  answer: string;
}

export const helpFaqs: Faq[] = [
  {
    question: "What if I am not good with technology?",
    answer:
      "MindR was designed for you. It asks one plain-language question at a time — like \"What does your business sell?\" — and builds the campaign from your answers. If you can answer a question, you can use MindR.",
  },
  {
    question: "What if I do not know what kind of video to make?",
    answer:
      "That is exactly the problem MindR solves. You describe your business and your goal, and MindR suggests the marketing angle, writes the video concept, and prepares everything for you. You never start from a blank page.",
  },
  {
    question: "Can I upload a product photo?",
    answer:
      "Yes. During the guided questions you can add a photo of your product. In this demonstration version the photo stays on your device and is only shown back to you — nothing is uploaded.",
  },
  {
    question: "What happens if a generation fails?",
    answer:
      "In the complete product, a technical failure should automatically return your credit, and MindR will invite you to try again. You will never quietly lose a credit to an error.",
  },
  {
    question: "Are the videos always 10 seconds?",
    answer:
      "Yes. Every video is exactly 10 seconds in the first version of MindR. This keeps campaigns focused on one clear message and ready for Instagram Reels, TikTok, and YouTube Shorts.",
  },
  {
    question: "Does MindR post the video for me?",
    answer:
      "MindR prepares the video and marketing materials. You review and post the content yourself in the first version. This keeps you in full control of your accounts and what your customers see.",
  },
  {
    question: "Who owns the final video?",
    answer:
      "You do. Videos created for your business are yours to download, post, and reuse in your marketing.",
  },
  {
    question: "Do I need video-editing experience?",
    answer:
      "No. There is nothing to edit. MindR delivers a finished 10-second video along with the caption, hashtags, and a posting recommendation. Your job is simply to review it and post it.",
  },
  {
    question: "Is this website the finished product?",
    answer:
      "Not yet. This site demonstrates the planned MindR workflow with clearly labeled demo content. Accounts, payments, and live video generation will be connected in a later build phase.",
  },
];

export const howVideosArticle = {
  title: "How MindR Creates Videos",
  body: [
    "MindR creates the strategy and video instructions, then securely sends the project to an AI video-generation service. The completed video is returned to MindR for you to review.",
    "You never need to write instructions yourself. MindR turns your plain-language answers — what you sell, who you want to reach, and what you want to promote — into a complete campaign plan.",
    "Every video is exactly 10 seconds and vertical, built for Instagram Reels, TikTok, and YouTube Shorts. Alongside the video you receive the campaign strategy, a caption, hashtags, and a posting recommendation.",
    "MindR uses third-party technology services behind the scenes. The specific services may change as the platform improves.",
  ],
};
