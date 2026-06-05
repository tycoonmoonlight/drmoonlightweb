import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { SITE, WHATSAPP_URL } from "@/lib/site-data";
import portrait from "@/assets/about-portrait.jpg";
import { Mail, MessageCircle, Instagram, Linkedin } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Dr. Moonlight" },
      { name: "description", content: "Ezulu Chukwuemerie Miracle — veterinarian, creative director and founder of the Moonlight practice." },
      { property: "og:title", content: "About Dr. Moonlight" },
      { property: "og:description", content: "Veterinarian. Creative. Founder." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <PageShell>
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 lg:pt-28 pb-20 lg:pb-32 grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-start">
        <div className="lg:sticky lg:top-28">
          <div className="aspect-[4/5] overflow-hidden border border-primary/30">
            <img
              src={portrait}
              alt="Dr. Moonlight portrait"
              className="w-full h-full object-cover"
              width={1024}
              height={1280}
              loading="lazy"
            />
          </div>
          <p className="mt-4 text-xs tracking-[0.3em] text-primary uppercase">
            Dr. Ezulu C. Miracle · Moonlight
          </p>
        </div>

        <div>
          <p className="text-xs tracking-[0.3em] text-primary uppercase mb-6">03 · About</p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-foreground leading-[0.95] text-balance">
            Two practices. <span className="italic gold-shimmer">One philosophy.</span>
          </h1>

          <div className="mt-10 space-y-6 text-foreground/85 leading-relaxed text-lg">
            <p>
              I'm <strong className="text-foreground">Ezulu Chukwuemerie Miracle</strong> — most people
              know me as <em className="text-primary">Moonlight</em>, or <em className="text-primary">Dr.
              Moonlight</em>. By profession I'm a veterinary doctor. By calling, I'm a builder of
              brands, websites, content, and music careers.
            </p>
            <p>
              The bridge between those worlds is the same instinct: care for the living thing in
              front of you, diagnose what's wrong, prescribe what's right, and follow through with
              precision. Whether it's an animal or a brand, the discipline is identical.
            </p>
            <p>
              Through the Moonlight practice I work with founders, creators and artists who want
              their identity, voice and digital presence handled with the same rigour a clinician
              brings to surgery — calm, methodical, and uncompromising about quality.
            </p>
          </div>

          {/* DISCIPLINES */}
          <div className="mt-14">
            <p className="text-xs tracking-[0.3em] text-primary uppercase mb-6">Disciplines</p>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-foreground">
              {[
                "Veterinary Medicine",
                "Brand Strategy",
                "Web Development",
                "Social Media Management",
                "Digital Marketing",
                "2D Animation",
                "Video & Graphics",
                "Artist Management",
              ].map((d) => (
                <p key={d} className="font-serif text-xl border-b border-border/40 pb-2">
                  · {d}
                </p>
              ))}
            </div>
          </div>

          {/* CONTACT */}
          <div className="mt-14 p-8 border border-primary/30 bg-card/30">
            <p className="text-xs tracking-[0.3em] text-primary uppercase mb-4">Direct contact</p>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-3 text-foreground hover:text-primary">
                <Mail size={16} className="text-primary" /> {SITE.email}
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-foreground hover:text-primary">
                <MessageCircle size={16} className="text-primary" /> {SITE.phone}
              </a>
              <a href={SITE.socials.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-foreground hover:text-primary">
                <Instagram size={16} className="text-primary" /> @bhigmoonlight
              </a>
              <a href={SITE.socials.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-foreground hover:text-primary">
                <Linkedin size={16} className="text-primary" /> Dr. Ezulu Miracle
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
