export const SITE = {
  name: "Dr. Moonlight",
  fullName: "Ezulu Chukwuemerie Miracle",
  tagline: "Vet by training. Creative by craft.",
  intro:
    "A multidisciplinary creative building bold brands, sharp digital experiences, and unforgettable identities for businesses, artists, and visionaries.",
  email: "drmoonlight001@gmail.com",
  phone: "+447446183794",
  socials: {
    tiktok: "https://tiktok.com/@bhigmoonlight",
    x: "https://x.com/bhigmoonlight",
    linkedin: "https://www.linkedin.com/in/dr-ezulu-miracle",
    instagram: "https://instagram.com/bhigmoonlight",
  },
};

export const WHATSAPP_MESSAGE =
  "Hi Dr. Moonlight, I found you through your website and I'd love to start a project with you. Here's a quick brief of what I'm looking for:";

export const WHATSAPP_URL = `https://wa.me/${SITE.phone.replace(
  /\D/g,
  ""
)}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  theme: "noir" | "editorial" | "neon" | "minimal" | "magazine" | "studio" | "poster";
  accent: string; // hex used in PDF
  deliverables: string[];
  projects: {
    title: string;
    client: string;
    summary: string;
    tags: string[];
  }[];
};

export const SERVICES: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    short: "Custom websites & web apps that perform.",
    description:
      "Production-ready websites and web applications — from marketing sites to dashboards. Designed in-house, built with modern stacks, optimized for speed and SEO.",
    theme: "editorial",
    accent: "#c9a84c",
    deliverables: [
      "Responsive landing pages & marketing sites",
      "E-commerce builds (Shopify, custom)",
      "Web apps with auth, dashboards, payments",
      "Performance & SEO optimization",
      "Domain, hosting & deployment",
    ],
    projects: [
      { title: "Artist EPK Site", client: "Independent Music Artist", summary: "Single-page electronic press kit with embedded music, tour dates, and press downloads.", tags: ["Next.js", "Music"] },
      { title: "Vet Clinic Booking", client: "Private Clinic", summary: "Appointment booking platform with patient records and SMS reminders.", tags: ["SaaS", "Healthcare"] },
      { title: "Brand Landing Page", client: "Fashion Startup", summary: "Conversion-focused landing page with waitlist capture and analytics.", tags: ["Landing", "Fashion"] },
    ],
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    short: "Daily content, growth & community.",
    description:
      "End-to-end management of brand and personal social presences — content calendars, daily posting, community management, paid amplification and analytics reporting.",
    theme: "studio",
    accent: "#f0d78c",
    deliverables: [
      "Monthly content calendars",
      "Daily posting across IG, TikTok, X, LinkedIn",
      "Community management & DMs",
      "Reels, shorts & carousels",
      "Monthly growth reports",
    ],
    projects: [
      { title: "Artist Launch Campaign", client: "Afrobeats Artist", summary: "Pre-release rollout that grew IG from 4k to 38k in 6 weeks.", tags: ["IG", "TikTok"] },
      { title: "Fitness Coach Brand", client: "Personal Trainer", summary: "Content system that booked out 1:1 coaching slots within 30 days.", tags: ["Reels", "Lead-gen"] },
      { title: "Local Restaurant", client: "Hospitality", summary: "Weekly content + paid ads driving consistent weekend reservations.", tags: ["Ads", "Hospitality"] },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    short: "Paid, organic & performance.",
    description:
      "Multi-channel digital marketing — Meta & TikTok ads, Google Ads, SEO, email funnels, and conversion-rate optimization with weekly performance reviews.",
    theme: "neon",
    accent: "#c9a84c",
    deliverables: [
      "Paid ads (Meta, TikTok, Google)",
      "SEO & content strategy",
      "Email marketing & automations",
      "Landing page CRO",
      "Weekly performance dashboards",
    ],
    projects: [
      { title: "E-com Scale-up", client: "DTC Skincare", summary: "Scaled Meta ads from £2k to £18k monthly spend at 3.4x ROAS.", tags: ["Meta", "DTC"] },
      { title: "Event Ticket Push", client: "Music Festival", summary: "Sold out 2,000 tickets via TikTok + influencer seeding.", tags: ["TikTok", "Events"] },
      { title: "Course Launch Funnel", client: "Online Educator", summary: "Email + paid funnel generated £42k in first cohort launch.", tags: ["Email", "Funnel"] },
    ],
  },
  {
    slug: "brand-strategy",
    title: "Brand Strategy",
    short: "Positioning, identity & narrative.",
    description:
      "Strategic brand foundations — positioning, voice, visual identity systems and rollout. For founders launching a brand or refreshing an existing one.",
    theme: "magazine",
    accent: "#c9a84c",
    deliverables: [
      "Brand discovery & positioning workshop",
      "Verbal identity (name, voice, tagline)",
      "Visual identity (logo, palette, type)",
      "Brand guidelines (PDF)",
      "Rollout across digital & print",
    ],
    projects: [
      { title: "Vet Clinic Rebrand", client: "Veterinary Group", summary: "Full strategy + identity refresh for a 3-location vet practice.", tags: ["Identity", "Healthcare"] },
      { title: "Music Label Identity", client: "Independent Label", summary: "Naming, logo system and artist visual templates.", tags: ["Music", "Identity"] },
      { title: "Wellness Startup", client: "DTC Brand", summary: "Positioning + identity for a Series-seed wellness startup.", tags: ["Wellness", "DTC"] },
    ],
  },
  {
    slug: "2d-animation",
    title: "2D Animation",
    short: "Motion that moves audiences.",
    description:
      "Custom 2D motion design — explainer videos, brand intros, lyric videos, social motion ads and animated logos with frame-perfect craft.",
    theme: "poster",
    accent: "#f0d78c",
    deliverables: [
      "Explainer animations (30–90s)",
      "Lyric & visualiser videos",
      "Social motion ads (9:16, 1:1)",
      "Animated logos & stings",
      "Storyboards & scripting",
    ],
    projects: [
      { title: "Single Visualiser", client: "Recording Artist", summary: "Looping 4-min visualiser used across YouTube and streaming.", tags: ["Music", "Visualiser"] },
      { title: "App Explainer", client: "Fintech Startup", summary: "60s product explainer for ad campaigns and landing page.", tags: ["Explainer", "Fintech"] },
      { title: "Logo Sting Pack", client: "Creator", summary: "Set of 6 animated logo intros for YouTube and IG content.", tags: ["Logo", "Motion"] },
    ],
  },
  {
    slug: "video-and-graphics",
    title: "Video & Graphics",
    short: "Premium video edits & brand graphics.",
    description:
      "High-end video editing, reels, ads, podcast clips and brand graphics — covers, thumbnails, ad creative, decks and merch artwork.",
    theme: "minimal",
    accent: "#c9a84c",
    deliverables: [
      "Reels, shorts & vertical edits",
      "Podcast video editing",
      "YouTube thumbnails & covers",
      "Ad creative (static + motion)",
      "Decks, flyers, merch artwork",
    ],
    projects: [
      { title: "Podcast Edit System", client: "Weekly Podcast", summary: "Long-form edit + 6 vertical clips per episode, weekly cadence.", tags: ["Podcast", "Video"] },
      { title: "Reels Subscription", client: "Personal Brand", summary: "12 reels/month, fully written, shot-listed and edited.", tags: ["Reels", "Branding"] },
      { title: "Ad Creative Pack", client: "E-com Brand", summary: "20 static + 8 motion ad creatives for paid testing.", tags: ["Ads", "Static + Motion"] },
    ],
  },
  {
    slug: "artist-management",
    title: "Music Artist Management",
    short: "From rollout to release strategy.",
    description:
      "Artist management & promotion — release rollouts, marketing campaigns, brand partnerships, digital distribution and tour/show coordination.",
    theme: "noir",
    accent: "#c9a84c",
    deliverables: [
      "Release rollout strategy",
      "Pre-save & playlist pitching",
      "Press & influencer outreach",
      "Brand partnership negotiation",
      "Tour & show coordination",
    ],
    projects: [
      { title: "Single Rollout", client: "Afrobeats Artist", summary: "4-week rollout: 1.2M streams in first month, 3 editorial playlists.", tags: ["Rollout", "Afrobeats"] },
      { title: "EP Launch", client: "R&B Artist", summary: "Full 7-track EP launch with visual rollout and listening party.", tags: ["EP", "R&B"] },
      { title: "Brand Deal", client: "Hip-Hop Artist", summary: "Negotiated 6-figure apparel brand partnership and content deal.", tags: ["Partnership", "Hip-Hop"] },
    ],
  },
];

export const PARTNERSHIPS = [
  { name: "Bhig Moonlight Media", role: "Founder", description: "Personal creative studio covering brand, content and digital." },
  { name: "Independent Artists Roster", role: "Manager / Strategist", description: "Working with emerging Afrobeats, R&B and Hip-Hop artists across UK and Nigeria." },
  { name: "Veterinary Practice", role: "Practicing Veterinarian", description: "Clinical work alongside the creative practice — animal health is the foundation." },
  { name: "Brand Collaborations", role: "Creative Partner", description: "Open partnerships with fashion, wellness, music and hospitality brands." },
];
