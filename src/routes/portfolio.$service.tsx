import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { SERVICES, WHATSAPP_URL } from "@/lib/site-data";
import { downloadServicePDF } from "@/lib/pdf-generator";
import { ArrowLeft, Download, MessageCircle, Check } from "lucide-react";

export const Route = createFileRoute("/portfolio/$service")({
  loader: ({ params }) => {
    const service = SERVICES.find((s) => s.slug === params.service);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.service.title} — Dr. Moonlight` },
          { name: "description", content: loaderData.service.short },
          { property: "og:title", content: `${loaderData.service.title} — Dr. Moonlight` },
          { property: "og:description", content: loaderData.service.short },
        ]
      : [],
  }),
  component: ServicePage,
  notFoundComponent: () => (
    <PageShell>
      <div className="max-w-3xl mx-auto px-6 py-32 text-center">
        <h1 className="font-serif text-5xl">Service not found</h1>
        <Link to="/portfolio" className="mt-6 inline-block text-primary">← Back to portfolio</Link>
      </div>
    </PageShell>
  ),
  errorComponent: ({ error }) => (
    <PageShell>
      <div className="max-w-3xl mx-auto px-6 py-32 text-center">
        <h1 className="font-serif text-3xl">Something went wrong</h1>
        <p className="mt-3 text-muted-foreground">{error.message}</p>
      </div>
    </PageShell>
  ),
});

function ServicePage() {
  const { service } = Route.useLoaderData() as { service: typeof SERVICES[number] };


  return (
    <PageShell>
      <section className="max-w-6xl mx-auto px-6 lg:px-10 pt-20 lg:pt-24 pb-12">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-12">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowLeft size={16} /> All portfolios
          </Link>
          <button
            onClick={() => downloadServicePDF(service)}
            className="group inline-flex items-center gap-2 px-5 py-3 bg-primary text-primary-foreground hover:bg-accent rounded-sm text-sm tracking-wide transition-all"
          >
            <Download size={16} />
            Download Portfolio (PDF)
          </button>
        </div>

        <p className="text-xs tracking-[0.3em] text-primary uppercase mb-6">
          Case File · {service.theme.toUpperCase()} Edition
        </p>
        <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl leading-[0.95] text-foreground text-balance">
          {service.title.split(" ").map((w, i, arr) =>
            i === arr.length - 1 ? (
              <span key={i} className="italic gold-shimmer"> {w}</span>
            ) : (
              <span key={i}>{i > 0 ? " " : ""}{w}</span>
            )
          )}
        </h1>
        <p className="mt-8 text-lg text-muted-foreground max-w-3xl leading-relaxed">
          {service.description}
        </p>
      </section>

      {/* DELIVERABLES */}
      <section className="border-y border-border/40 bg-card/30">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-10">
            <div>
              <p className="text-xs tracking-[0.3em] text-primary uppercase mb-3">01 · Scope</p>
              <h2 className="font-serif text-3xl text-foreground">What's included</h2>
            </div>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-foreground">
                  <Check size={18} className="text-primary mt-1 shrink-0" />
                  <span className="text-sm sm:text-base leading-relaxed">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="max-w-6xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] text-primary uppercase mb-3">02 · Selected Work</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-foreground">Recent case studies</h2>
        </div>
        <div className="space-y-px bg-border/40">
          {service.projects.map((p, i) => (
            <div key={p.title} className="bg-background p-8 lg:p-10 grid lg:grid-cols-[auto_1fr_auto] gap-6 lg:gap-10 items-start hover:bg-card/40 transition-colors">
              <span className="font-serif text-3xl italic text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-serif text-2xl lg:text-3xl text-foreground">{p.title}</h3>
                <p className="text-sm italic text-muted-foreground mt-1">for {p.client}</p>
                <p className="mt-3 text-foreground/80 leading-relaxed max-w-2xl">{p.summary}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs px-3 py-1 border border-primary/40 text-primary rounded-sm tracking-wide">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/40">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-20 lg:py-28 text-center">
          <h2 className="font-serif text-4xl sm:text-6xl text-foreground text-balance">
            Bring your <span className="italic gold-shimmer">{service.title.toLowerCase()}</span> brief.
          </h2>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-primary text-primary-foreground hover:bg-accent rounded-sm text-sm tracking-wide"
            >
              <MessageCircle size={18} /> Start a Project
            </a>
            <button
              onClick={() => downloadServicePDF(service)}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-sm text-sm tracking-wide transition-all"
            >
              <Download size={16} /> Download as PDF
            </button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
