/** Demo campaign gallery data. All campaigns are fictional demonstrations. */

export const industries = [
  "Restaurant",
  "Fashion",
  "Fitness",
  "Beauty",
  "Real Estate",
  "Retail",
  "Events",
  "Online Business",
] as const;

export const styles = [
  "Cinematic",
  "Funny",
  "Luxury",
  "Animated",
  "Emotional",
  "Bold",
  "Futuristic",
  "Product Showcase",
] as const;

export const goals = [
  "Promote a Product",
  "Announce a Sale",
  "Get More Customers",
  "Promote an Event",
  "Build Awareness",
  "Launch Something New",
] as const;

export type Industry = (typeof industries)[number];
export type StyleName = (typeof styles)[number];
export type GoalName = (typeof goals)[number];

export interface DemoCampaign {
  id: string;
  businessType: string;
  industry: Industry;
  title: string;
  goal: GoalName;
  style: StyleName;
  caption: string;
  hashtags: string[];
  strategy: string;
  concept: string;
  platform: "Instagram Reels" | "TikTok" | "YouTube Shorts";
  /** Tailwind gradient classes for the vertical thumbnail placeholder. */
  thumb: string;
}

export const demoCampaigns: DemoCampaign[] = [
  {
    id: "golden-hour-latte",
    businessType: "Neighborhood coffee shop",
    industry: "Restaurant",
    title: "The Golden Hour Latte",
    goal: "Promote a Product",
    style: "Cinematic",
    caption:
      "Slow mornings deserve something special. Our caramel latte is here — warm, golden, and made for you. ☕",
    hashtags: ["#CaramelLatte", "#CoffeeShop", "#SupportLocal", "#MorningRitual"],
    strategy:
      "Lead with warmth and atmosphere. Position the new drink as a small daily reward for busy locals.",
    concept:
      "Steam rises from a fresh latte in soft morning light. Caramel drizzles in slow motion. A smiling hand lifts the cup toward the window.",
    platform: "Instagram Reels",
    thumb: "from-amber/40 via-ember/30 to-night",
  },
  {
    id: "weekend-drop",
    businessType: "Independent streetwear label",
    industry: "Fashion",
    title: "The Weekend Drop",
    goal: "Launch Something New",
    style: "Bold",
    caption:
      "New colors. Limited run. The weekend drop goes live Friday at noon — set a reminder. 🔥",
    hashtags: ["#Streetwear", "#NewDrop", "#LimitedRun", "#FridayRelease"],
    strategy:
      "Create anticipation with fast cuts and bold typography. Make the release time impossible to miss.",
    concept:
      "Quick flashes of fabric texture and stitching. Bold text slams in: NEW COLORS. FRIDAY. NOON. A model turns toward camera on the final beat.",
    platform: "TikTok",
    thumb: "from-pulse/40 via-surface to-night",
  },
  {
    id: "first-class-free",
    businessType: "Boutique fitness studio",
    industry: "Fitness",
    title: "Your First Class Is Free",
    goal: "Get More Customers",
    style: "Emotional",
    caption:
      "Everyone in this room had a first day. Yours can be this week — your first class is on us. 💪",
    hashtags: ["#FirstClassFree", "#FitnessJourney", "#LocalGym", "#StartToday"],
    strategy:
      "Lower the fear of walking in the door. Show real warmth and community instead of intensity.",
    concept:
      "A nervous newcomer pauses at the studio door. Inside, a trainer waves them over. High fives, laughter, and a final shot of the group cheering.",
    platform: "Instagram Reels",
    thumb: "from-mint/30 via-charcoal to-night",
  },
  {
    id: "glow-hour",
    businessType: "Skincare and beauty bar",
    industry: "Beauty",
    title: "Glow Hour",
    goal: "Announce a Sale",
    style: "Luxury",
    caption:
      "Glow Hour is here: 20% off every facial this week only. Your skin will thank you. ✨",
    hashtags: ["#GlowUp", "#SkincareSale", "#SelfCare", "#BeautyBar"],
    strategy:
      "Pair a calm, premium feeling with a clear limited-time offer so the sale feels special, not pushy.",
    concept:
      "Soft close-ups of glowing skin and gentle product textures. Gold light sweeps across the screen as the offer appears in elegant type.",
    platform: "Instagram Reels",
    thumb: "from-ember-soft/30 via-surface to-night",
  },
  {
    id: "open-house-sunday",
    businessType: "Local real estate agent",
    industry: "Real Estate",
    title: "Open House Sunday",
    goal: "Promote an Event",
    style: "Cinematic",
    caption:
      "Sunday, 1–4 PM. Come see the light in this one for yourself — 3 beds, 2 baths, and a backyard made for summer.",
    hashtags: ["#OpenHouse", "#DreamHome", "#HouseHunting", "#JustListed"],
    strategy:
      "Sell the feeling of the home, not the square footage. End with a clear time and invitation.",
    concept:
      "Sunlight moves through an open living room. A slow glide toward the backyard. The date and time appear over the golden final frame.",
    platform: "YouTube Shorts",
    thumb: "from-pulse-soft/25 via-charcoal to-night",
  },
  {
    id: "shelf-refresh",
    businessType: "Family-run bookshop",
    industry: "Retail",
    title: "The Shelf Refresh",
    goal: "Build Awareness",
    style: "Animated",
    caption:
      "New month, new shelves. Come wander — your next favorite book is already waiting. 📚",
    hashtags: ["#Bookshop", "#ShopLocal", "#NewArrivals", "#ReadMore"],
    strategy:
      "Use playful motion to make the shop feel alive and welcoming to browsers, not just buyers.",
    concept:
      "Illustrated books hop off a delivery box and arrange themselves on shelves. One book opens like a door, inviting the viewer inside.",
    platform: "TikTok",
    thumb: "from-amber/25 via-surface to-night",
  },
  {
    id: "night-market",
    businessType: "Community night market",
    industry: "Events",
    title: "Night Market Returns",
    goal: "Promote an Event",
    style: "Funny",
    caption:
      "Warning: attending the Night Market may cause extreme happiness and mild dumpling addiction. Saturday, 6 PM. 🏮",
    hashtags: ["#NightMarket", "#StreetFood", "#WeekendPlans", "#LocalEvents"],
    strategy:
      "Use light humor to make the event feel fun and low-pressure. The date lands as the punchline.",
    concept:
      "A person dramatically 'trains' for the market: stretching before eating, warming up chopsticks. Final shot: lanterns light up with the date.",
    platform: "TikTok",
    thumb: "from-coral/25 via-charcoal to-night",
  },
  {
    id: "unbox-the-future",
    businessType: "Online gadget accessories shop",
    industry: "Online Business",
    title: "Unbox the Future",
    goal: "Promote a Product",
    style: "Futuristic",
    caption:
      "Your desk called. It wants an upgrade. Free shipping on the new stand this week. 🚀",
    hashtags: ["#DeskSetup", "#TechAccessories", "#WorkFromHome", "#NewGear"],
    strategy:
      "Show the product as the hero of a sleek transformation from cluttered desk to clean setup.",
    concept:
      "A messy desk dissolves into a glowing grid. The product assembles itself piece by piece in blue light, landing on a perfect modern desk.",
    platform: "YouTube Shorts",
    thumb: "from-pulse/35 via-night to-charcoal",
  },
  {
    id: "fresh-fade-friday",
    businessType: "Neighborhood barbershop",
    industry: "Retail",
    title: "Fresh Fade Friday",
    goal: "Get More Customers",
    style: "Product Showcase",
    caption:
      "Walk in tired, walk out sharp. Book your Friday chair before they're gone. 💈",
    hashtags: ["#Barbershop", "#FreshCut", "#BookNow", "#FridayFade"],
    strategy:
      "Showcase the craft up close so the result speaks for itself, then make booking feel urgent but honest.",
    concept:
      "Macro shots of clippers, a crisp line-up, and the chair spinning toward the mirror. The reveal lands with a confident nod.",
    platform: "Instagram Reels",
    thumb: "from-fog/20 via-surface to-night",
  },
];
