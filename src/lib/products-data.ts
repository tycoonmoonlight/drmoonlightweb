// Edit this file to add/remove digital products.
// All prices are USD.
export interface DigitalProduct {
  id: string;
  name: string;
  tagline: string;
  description: string;
  priceUsd: number;
  category: "Template" | "Preset" | "Guide" | "Asset Pack" | "Course";
  image?: string;
  /** Purchase / checkout link (Gumroad, Stripe, Lemon Squeezy, etc.) */
  buyUrl: string;
  features?: string[];
}

export const PRODUCTS: DigitalProduct[] = [
  {
    id: "brand-starter",
    name: "Brand Starter Kit",
    tagline: "Logo + identity templates for founders.",
    description:
      "Editable Figma + Canva templates: logo system, color palette, type pairings, social templates and a 12-page brand guidelines doc.",
    priceUsd: 49,
    category: "Template",
    buyUrl: "https://example.com/checkout/brand-starter",
    features: ["Figma + Canva files", "12-page brand guide", "Lifetime updates"],
  },
  {
    id: "reels-pack",
    name: "Reels Creator Pack",
    tagline: "120+ animated templates for short-form.",
    description:
      "Premiere Pro & CapCut templates for hooks, transitions and CTAs. Perfect for creators and small brands.",
    priceUsd: 29,
    category: "Asset Pack",
    buyUrl: "https://example.com/checkout/reels-pack",
    features: ["120+ templates", "Premiere + CapCut", "Sound effects pack"],
  },
  {
    id: "artist-rollout-guide",
    name: "Artist Rollout Playbook",
    tagline: "The exact 4-week single-release system.",
    description:
      "120-page PDF + Notion template covering pre-save funnels, content calendars, playlist pitching and press outreach.",
    priceUsd: 79,
    category: "Guide",
    buyUrl: "https://example.com/checkout/artist-rollout",
    features: ["PDF playbook", "Notion template", "Email outreach scripts"],
  },
];
