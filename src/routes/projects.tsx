import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { PARTNERSHIPS, SERVICES, WHATSAPP_URL } from "@/lib/site-data";
import { ArrowUpRight, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects & Partnerships — Dr. Moonlight" },
      { name: "description", content: "Brands, companies and artists in active partnership with Dr. Moonlight." },
      { property: "og:title", content: "Projects & Partnerships — Dr. Moonlight" },
      { property: "og:description", content: "Active brand and artist partnerships." },
    ],
  }),
  component: Projects,
});

function Projects() {
  // Aggregate all projects across services for the showcase
  const allProjects = SERVICES.flatMap((s) =>
    s.projects.map((p) => ({ ...p, service: s.title, slug: s.slug, theme: s.theme }))
  );

  return (
    <PageShell>
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 lg:pt-28 pb-12">
        <p className="text-xs tracking-[0.3em] text-primary uppercase mb-6">02 · Projects</p>
        <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl text-foreground leading-[0.95] text-balance">
          The work, <span className="italic gold-shimmer">in motion.</span>
        </h1>
        <p className="mt-6 text-muted-foreground max-w-2xl">
          A live index of brands, artists and companies I'm currently building with — across
          clinical, creative and commercial work.
        </p>
      </section>

      {/* PARTNERSHIPS */}
      <section className="border-y border-border/40 bg-card/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
          <p className="text-xs tracking-[0.3em] text-primary uppercase mb-8">Active partnerships</p>
          <div className="grid md:grid-cols-2 gap-px bg-border/40">
            {PARTNERSHIPS.map((p) => (
              <div key={p.name} className="bg-background p-8 lg:p-10">
                <p className="text-xs tracking-widest text-primary mb-2">{p.role.toUpperCase()}</p>
                <h3 className="font-serif text-2xl lg:text-3xl text-foreground">{p.name}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ALL PROJECTS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <p className="text-xs tracking-[0.3em] text-primary uppercase mb-3">All case studies</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-foreground">Selected projects</h2>
          </div>
          <p className="text-sm text-muted-foreground">{allProjects.length} projects · 7 disciplines</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {allProjects.map((p, i) => (
            <article
              key={i}
              className="group border border-border/40 hover:border-primary/60 transition-all p-7 lg:p-8 flex flex-col"
            >
              <p className="text-[10px] tracking-[0.25em] text-primary uppercase mb-3">{p.service}</p>
              <h3 className="font-serif text-2xl text-foreground group-hover:gold-shimmer transition-all">
                {p.title}
              </h3>
              <p className="mt-1 text-xs italic text-muted-foreground">for {p.client}</p>
              <p className="mt-4 text-sm text-foreground/80 leading-relaxed">{p.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2 pt-5 border-t border-border/40">
                {p.tags.map((t) => (
                  <span key={t} className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    · {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/40">
        <div className="max-w-5xl mx-auto px-6 lg:px-10 py-20 lg:py-28 text-center">
          <h2 className="font-serif text-4xl sm:text-6xl text-foreground text-balance">
            Add your name <span className="italic gold-shimmer">to the index.</span>
          </h2>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground hover:bg-accent transition-all rounded-sm text-sm tracking-wide"
          >
            <MessageCircle size={18} /> Start a Project <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </PageShell>
  );
}
