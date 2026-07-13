/** Options and copy for the Create Video demo wizard. */

export const audienceOptions = [
  { id: "local", label: "Local Customers", hint: "People near your business" },
  { id: "young-adults", label: "Young Adults", hint: "Roughly ages 18–35" },
  { id: "parents", label: "Parents", hint: "Families and caregivers" },
  { id: "business-owners", label: "Business Owners", hint: "Other companies and pros" },
  { id: "online-shoppers", label: "Online Shoppers", hint: "People who buy on the web" },
  { id: "everyone", label: "Everyone", hint: "A broad, general audience" },
  { id: "other", label: "Other", hint: "Describe your own audience" },
] as const;

export const goalOptions = [
  { id: "customers", label: "Get More Customers", hint: "Bring people through the door" },
  { id: "product", label: "Promote a Product", hint: "Put one item in the spotlight" },
  { id: "sale", label: "Announce a Sale", hint: "Share a discount or offer" },
  { id: "event", label: "Promote an Event", hint: "Invite people to something" },
  { id: "followers", label: "Grow Followers", hint: "Build your social audience" },
  { id: "awareness", label: "Build Awareness", hint: "Help people discover you" },
] as const;

export const styleOptions = [
  { id: "cinematic", label: "Cinematic", hint: "Warm light and slow, beautiful shots" },
  { id: "funny", label: "Funny", hint: "Light humor that makes people smile" },
  { id: "luxury", label: "Luxury", hint: "Elegant, calm, and premium" },
  { id: "animated", label: "Animated", hint: "Playful illustration and motion" },
  { id: "emotional", label: "Emotional", hint: "Heartfelt and human" },
  { id: "bold", label: "Bold", hint: "Fast cuts and strong statements" },
  { id: "futuristic", label: "Futuristic", hint: "Sleek, modern, and glowing" },
  { id: "showcase", label: "Product Showcase", hint: "Your product, up close" },
] as const;

export const loadingStages = [
  "Learning about your business",
  "Finding the best marketing angle",
  "Creating your campaign strategy",
  "Writing your 10-second video idea",
  "Preparing your video instructions",
  "Writing your caption and hashtags",
  "Finishing your campaign",
] as const;
