import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { GALLERY, GALLERY_CATEGORIES, type GalleryCategory } from "@/lib/gallery-data";
import { X } from "lucide-react";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Dr. Moonlight" },
      { name: "description", content: "A visual gallery of Dr. Moonlight — self, work, art, tech and digital." },
      { property: "og:title", content: "Gallery — Dr. Moonlight" },
      { property: "og:description", content: "Photos, work, art, tech and digital from Dr. Moonlight." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const items = filter === "all" ? GALLERY : GALLERY.filter((i) => i.category === filter);

  return (
    <PageShell>
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-16">
        <p className="text-xs tracking-[0.3em] text-primary uppercase mb-4">· Visual Diary</p>
        <h1 className="font-serif text-5xl sm:text-7xl text-foreground">Gallery</h1>
        <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
          A living archive — self, work, art, tech and digital. New pieces drop regularly.
        </p>

        <div className="mt-10 flex flex-wrap gap-2">
          {GALLERY_CATEGORIES.map((c) => (
            <button
              key={c.value}
              onClick={() => setFilter(c.value)}
              className={`text-xs tracking-[0.2em] uppercase px-4 py-2 rounded-sm border transition-colors ${
                filter === c.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-primary hover:border-primary"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-32">
        {items.length === 0 ? (
          <p className="text-muted-foreground text-sm">Nothing here yet.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => setLightbox(item.src)}
                className="group relative aspect-square overflow-hidden rounded-sm bg-muted"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-primary">{item.category}</p>
                    <p className="text-sm text-foreground">{item.title}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-foreground hover:text-primary"
            aria-label="Close"
          >
            <X size={28} />
          </button>
          <img src={lightbox} alt="" className="max-h-[90vh] max-w-full object-contain rounded-sm" />
        </div>
      )}
    </PageShell>
  );
}
