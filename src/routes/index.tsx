import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { SERVICES, WHATSAPP_URL } from "@/lib/site-data";
import { ArrowUpRight, MessageCircle, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-moonlight.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dr. Moonlight — Creative Studio of Ezulu Miracle" },
      { name: "description", content: "Veterinarian, brand strategist, web developer and creative — building brands, artists, and digital experiences." },
      { property: "og:title", content: "Dr. Moonlight — Creative Studio" },
      { property: "og:description", content: "Web, brand, marketing, animation, video, artist management." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={heroImg}
            alt="Dr. Moonlight"
            className="w-full h-full object-cover object-center opacity-50"
            width={1280}
            height={1600}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 w-full">
          <div className="max-w-3xl fade-up">
            <p className="text-xs tracking-[0.3em] text-primary uppercase mb-6">
              · Dr. Ezulu Miracle · Est. Moonlight
            </p>
            <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl leading-[0.95] text-foreground text-balance">
              Vet by training.{" "}
              <span className="italic gold-shimmer">Creative</span>
              <br />
              by craft.
            </h1>
            <p className="mt-8 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
              I build brands, websites, content systems and music careers for founders, creators and
              artists who refuse to be ordinary.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-primary text-primary-foreground hover:bg-accent transition-all rounded-sm text-sm tracking-wide"
              >
                <MessageCircle size={18} />
                Start a Project
                <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
              <Link
                to="/portfolio"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all rounded-sm text-sm tracking-wide"
              >
                See Portfolio
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 text-xs tracking-[0.2em] uppercase text-muted-foreground">
              <span>Web Dev</span>
              <span className="text-primary">·</span>
              <span>Brand Strategy</span>
              <span className="text-primary">·</span>
              <span>Digital Marketing</span>
              <span className="text-primary">·</span>
              <span>2D Animation</span>
              <span className="text-primary">·</span>
              <span>Artist Mgmt</span>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div className="border-y border-border/40 py-6 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between flex-wrap gap-4">
          <p className="font-serif italic text-xl text-primary">"Light moves where it's needed."</p>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Available worldwide · Remote · UK based
          </p>
        </div>
      </div>

      {/* SERVICES SUMMARY */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-28">
            <p className="text-xs tracking-[0.3em] text-primary uppercase mb-4">01 · The Practice</p>
            <h2 className="font-serif text-4xl sm:text-5xl leading-tight text-foreground">
              Seven services. <span className="italic gold-shimmer">One studio.</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              From the first line of code to the final mix — a tight, opinionated creative practice
              led personally by Dr. Moonlight.
            </p>
            <Link
              to="/portfolio"
              className="mt-8 inline-flex items-center gap-2 text-primary hover:gap-3 transition-all text-sm tracking-wide"
            >
              View full portfolio <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-px bg-border/40">
            {SERVICES.map((s, i) => (
              <Link
                key={s.slug}
                to="/portfolio/$service"
                params={{ service: s.slug }}
                className="group bg-background hover:bg-card transition-colors p-6 lg:p-8 flex flex-col gap-3"
              >
                <span className="text-xs text-primary tracking-widest">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-2xl text-foreground group-hover:text-primary transition-colors">
                  {s.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.short}</p>
                <span className="mt-auto pt-4 text-xs text-primary inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  See work <ArrowUpRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32 text-center">
          <p className="text-xs tracking-[0.3em] text-primary uppercase mb-6">02 · Engage</p>
          <h2 className="font-serif text-5xl sm:text-7xl leading-tight text-foreground max-w-4xl mx-auto text-balance">
            Let's build something <span className="italic gold-shimmer">worth keeping.</span>
          </h2>
          <p className="mt-6 text-muted-foreground max-w-xl mx-auto">
            Click below — it opens straight to my WhatsApp with a brief ready to fill.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground hover:bg-accent transition-all rounded-sm text-sm tracking-wide"
          >
            <MessageCircle size={18} />
            Start a Project on WhatsApp
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </PageShell>
  );
}
