export const creator = {
  name: "Bhishika Doolub",
  role: "UGC Creator & Brand Storyteller",
  intro:
    "I create authentic, high-converting content that helps brands connect with their audience.",
  // Headshot lives in /public. Prefix with the base path so the raw <img>
  // resolves correctly when served from a GitHub Pages subpath (/ugc2/).
  photo: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/bhishika.jpg`,
  email: "hello@bhishikadoolub.com",
  calendly: "https://cal.com/bhishikadoolub",
  socials: {
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/",
    youtube: "https://youtube.com/",
    linkedin: "https://linkedin.com/",
  },
};

export const heroStats = [
  { value: 50, suffix: "M+", label: "Total Views" },
  { value: 100, suffix: "+", label: "Collaborations" },
  { value: 95, suffix: "%", label: "Client Satisfaction" },
];

export const brands = [
  "GLOSSIÉR",
  "Rare Beauty",
  "Sephora",
  "FENTY",
  "Drunk Elephant",
  "Olaplex",
  "Charlotte Tilbury",
  "Summer Fridays",
  "Tatcha",
  "Rhode",
];

export type VideoCard = {
  id: number;
  brand: string;
  category: string;
  result: string;
  gradient: string;
};

export const videos: VideoCard[] = [
  {
    id: 1,
    brand: "Rare Beauty",
    category: "Product Demo",
    result: "2.4M views · 14% CTR",
    gradient: "from-pink via-pink-deep to-lavender-deep",
  },
  {
    id: 2,
    brand: "Summer Fridays",
    category: "Skincare Routine",
    result: "+38% add-to-cart",
    gradient: "from-lavender via-lavender-deep to-pink",
  },
  {
    id: 3,
    brand: "Rhode",
    category: "TikTok Hook",
    result: "5.1M views · viral",
    gradient: "from-peach via-pink-soft to-pink",
  },
  {
    id: 4,
    brand: "Tatcha",
    category: "Unboxing",
    result: "+52% conversion",
    gradient: "from-lavender-soft via-lavender to-pink-deep",
  },
  {
    id: 5,
    brand: "Olaplex",
    category: "Before / After",
    result: "3.8M views",
    gradient: "from-pink-soft via-pink to-lavender",
  },
  {
    id: 6,
    brand: "Charlotte Tilbury",
    category: "GRWM",
    result: "+41% engagement",
    gradient: "from-peach via-pink to-lavender-deep",
  },
];

export const services = [
  {
    title: "UGC Video Creation",
    desc: "Scroll-stopping, native-feeling video built to convert across every feed.",
    icon: "video",
  },
  {
    title: "Product Demonstrations",
    desc: "Clear, persuasive demos that show value in the first three seconds.",
    icon: "box",
  },
  {
    title: "TikTok Content",
    desc: "Trend-aware hooks and edits engineered for the For You Page.",
    icon: "music",
  },
  {
    title: "Instagram Reels",
    desc: "Polished, on-brand Reels with retention-first pacing.",
    icon: "camera",
  },
  {
    title: "Lifestyle Content",
    desc: "Aspirational lifestyle storytelling that makes products irresistible.",
    icon: "sparkle",
  },
  {
    title: "Testimonial Videos",
    desc: "Authentic social proof that builds instant trust and credibility.",
    icon: "quote",
  },
];

export const metrics = [
  { value: 184, suffix: "%", label: "Avg. Engagement Increase" },
  { value: 63, suffix: "%", label: "Avg. Conversion Increase" },
  { value: 4.2, suffix: "x", label: "Reach Growth", decimals: 1 },
];

export const testimonials = [
  {
    quote:
      "Ava completely transformed our launch. The content felt so authentic that customers couldn't tell it was an ad — and our conversion rate nearly doubled.",
    name: "Sofia Martin",
    title: "Head of Growth, Rare Beauty",
  },
  {
    quote:
      "Working with Ava is the easiest part of any campaign. She understands the algorithm, the brand, and the customer better than most agencies we've hired.",
    name: "James Okafor",
    title: "Brand Director, Summer Fridays",
  },
  {
    quote:
      "One TikTok she made for us went viral and drove more revenue in 48 hours than our entire paid quarter. Genuinely a creative force.",
    name: "Mia Chen",
    title: "Founder, Rhode",
  },
  {
    quote:
      "Her eye for storytelling is unmatched. Every deliverable was on time, on brand, and outperformed our benchmarks. We rebooked instantly.",
    name: "Liam Park",
    title: "CMO, Tatcha",
  },
];
