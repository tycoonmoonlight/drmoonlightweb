import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { PRODUCTS } from "@/lib/products-data";
import { SITE } from "@/lib/site-data";
import { ArrowUpRight, Check } from "lucide-react";

const waNumber = SITE.phone.replace(/\D/g, "");
const buildWhatsAppUrl = (name: string, price: number, category: string) =>
  `https://wa.me/${waNumber}?text=${encodeURIComponent(
    `Hi Dr. Moonlight, I'd like to purchase the following digital product:\n\n• Product: ${name}\n• Category: ${category}\n• Price: $${price} USD\n\nPlease share payment details and next steps. Thank you!`
  )}`;

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Digital Products by Dr. Moonlight" },
      { name: "description", content: "Digital templates, guides and asset packs from Dr. Moonlight. Priced in USD." },
      { property: "og:title", content: "Shop — Dr. Moonlight Digital Products" },
      { property: "og:description", content: "Templates, guides and asset packs to level up your brand and content." },
      { property: "og:url", content: "/shop" },
      { property: "og:type", content: "product" },
    ],
    links: [{ rel: "canonical", href: "/shop" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: PRODUCTS.map((p, i) => ({
            "@type": "Product",
            position: i + 1,
            name: p.name,
            description: p.description,
            offers: {
              "@type": "Offer",
              priceCurrency: "USD",
              price: p.priceUsd,
              url: buildWhatsAppUrl(p.name, p.priceUsd, p.category),
              availability: "https://schema.org/InStock",
            },
          })),
        }),
      },
    ],
  }),
  component: ShopPage,
});

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function ShopPage() {
  return (
    <PageShell>
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-12">
        <p className="text-xs tracking-[0.3em] text-primary uppercase mb-4">· Digital Shop</p>
        <h1 className="font-serif text-5xl sm:text-7xl text-foreground">
          Built once. <span className="italic gold-shimmer">Yours forever.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
          Templates, playbooks and packs distilled from real client work. All prices in USD.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-32">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((p) => (
            <article
              key={p.id}
              className="group flex flex-col border border-border/60 rounded-sm bg-card/40 backdrop-blur-sm overflow-hidden hover:border-primary transition-colors"
            >
              {p.image && (
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-[10px] tracking-[0.25em] uppercase text-primary">{p.category}</p>
                <h2 className="mt-3 font-serif text-2xl text-foreground">{p.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{p.tagline}</p>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                {p.features && (
                  <ul className="mt-5 space-y-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check size={14} className="text-primary mt-1 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-6 pt-6 border-t border-border/40 flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-serif text-foreground">{usd.format(p.priceUsd)}</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">One-time · USD</p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(p.name, p.priceUsd, p.category)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Buy ${p.name} via WhatsApp`}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-primary text-primary-foreground hover:bg-accent transition-colors rounded-sm text-sm tracking-wide"
                  >
                    Buy on WhatsApp
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
