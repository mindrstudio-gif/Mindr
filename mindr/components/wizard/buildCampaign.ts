/**
 * Builds the simulated demo campaign from the visitor's answers.
 * Pure and deterministic — nothing here calls any service.
 */

export interface WizardAnswers {
  business: string;
  sells: string;
  promote: string;
  audience: string;
  goal: string;
  style: string;
  photoAdded: boolean;
}

export interface DemoCampaignResult {
  title: string;
  strategy: string;
  concept: string;
  instructions: string;
  caption: string;
  hashtags: string[];
  callToAction: string;
  platform: string;
  postingNote: string;
}

const styleScenes: Record<string, string> = {
  Cinematic:
    "Warm, slow-moving shots with soft light. The camera glides toward the star of the video and holds on a beautiful final frame.",
  Funny:
    "A light, playful setup with one gentle joke. The punchline lands right before your offer appears on screen.",
  Luxury:
    "Calm, elegant close-ups with rich texture and gold-toned light. Every frame feels premium and unhurried.",
  Animated:
    "Friendly illustrated motion brings your product to life, with playful shapes guiding the eye to your message.",
  Emotional:
    "Real human moments — a smile, a welcome, a small victory — building to a warm invitation.",
  Bold: "Fast cuts, strong colors, and confident text that makes your message impossible to miss.",
  Futuristic:
    "Sleek surfaces and glowing blue light. Your product appears piece by piece, like it is being assembled from light.",
  "Product Showcase":
    "Your product fills the frame — crisp close-ups from the best angles, ending on a clean shot with your offer.",
};

const goalCta: Record<string, { cta: string; platform: string }> = {
  "Get More Customers": { cta: "Visit us this week", platform: "Instagram Reels" },
  "Promote a Product": { cta: "Come try it today", platform: "Instagram Reels" },
  "Announce a Sale": { cta: "Don't miss the sale", platform: "TikTok" },
  "Promote an Event": { cta: "Save your spot", platform: "TikTok" },
  "Grow Followers": { cta: "Follow for more", platform: "TikTok" },
  "Build Awareness": { cta: "Discover something new nearby", platform: "YouTube Shorts" },
};

function toHashtag(text: string): string {
  const cleaned = text
    .split(/\s+/)
    .slice(0, 3)
    .map((word) => word.replace(/[^a-zA-Z0-9]/g, ""))
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join("");
  return cleaned ? `#${cleaned}` : "";
}

export function buildDemoCampaign(answers: WizardAnswers): DemoCampaignResult {
  const { business, promote, audience, goal, style, photoAdded } = answers;
  const scene = styleScenes[style] ?? styleScenes.Cinematic;
  const { cta, platform } = goalCta[goal] ?? goalCta["Promote a Product"];

  const hashtags = [
    toHashtag(promote),
    toHashtag(business),
    goal === "Announce a Sale" ? "#Sale" : "#SmallBusiness",
    "#ShortVideo",
  ].filter(Boolean);

  return {
    title: `Spotlight: ${promote}`,
    strategy: `Put ${promote.toLowerCase()} in front of ${audience.toLowerCase()} with one clear, ${style.toLowerCase()} message. The goal is simple: ${goal.toLowerCase()}. Every second of the video points to that goal.`,
    concept: `${scene} The video opens on ${promote.toLowerCase()}, builds interest for a few seconds, and closes with your invitation: “${cta}.”`,
    instructions: `10-second vertical video (9:16) for ${business}. Subject: ${promote}. Mood: ${style}. Audience: ${audience}. ${
      photoAdded
        ? "Feature the provided product photo as the visual centerpiece."
        : "Create the product visuals from the campaign description."
    } End with the on-screen message: “${cta}.”`,
    caption: `${promote} — made for you. ${cta} at ${business}. ✨`,
    hashtags,
    callToAction: cta,
    platform,
    postingNote: `Post in the ${platform} format during your audience's free time — early evening usually works well for ${audience.toLowerCase()}. Reply to early comments to help the post travel further.`,
  };
}
