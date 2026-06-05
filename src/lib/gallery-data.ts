// Edit this file to add/remove gallery items.
// `src` can be an external URL or a local import path.
// Categories: "self" | "work" | "art" | "tech" | "digital"
export type GalleryCategory = "self" | "work" | "art" | "tech" | "digital";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  src: string;
  caption?: string;
}

export const GALLERY_CATEGORIES: { value: GalleryCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "self", label: "Self" },
  { value: "work", label: "Work" },
  { value: "art", label: "Art" },
  { value: "tech", label: "Tech" },
  { value: "digital", label: "Digital" },
];

export const GALLERY: GalleryItem[] = [
  // Placeholder items — replace `src` with your own image URLs or imported assets.
  { id: "self-1", title: "Portrait", category: "self", src: "/assets/about-portrait.jpg", caption: "Studio portrait" },
  { id: "work-1", title: "On Set", category: "work", src: "/assets/hero-moonlight.jpg", caption: "Behind the scenes" },
  // Add more by appending objects here. e.g.
  // { id: "art-1", title: "Untitled", category: "art", src: "https://...", caption: "..." },
];
