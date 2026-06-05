import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { SERVICES } from "@/lib/site-data";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: "Portfolio — Dr. Moonlight" },
      { name: "description", content: "Selected work across web, brand, marketing, animation, video and artist management." },
      { property: "og:title", content: "Portfolio — Dr. Moonlight" },
      { property: "og:description", content: "Selected work across seven creative disciplines." },
    ],
  }),
  component: PortfolioIndex,
});

function PortfolioIndex() {
  return (
    <PageShell>
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 lg:pt-28 pb-12">
        <p className="text-xs tracking-[0.3em] text-primary uppercase mb-6">The Portfolio</p>
        <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl text-foreground leading-[0.95] text-balance">
          Seven crafts. <span className="italic gold-shimmer">One signature.</span>
        </h1>
        <p className="mt-6 text-muted-foreground max-w-2xl">
          Choose a discipline to see selected work, deliverables, and download the full case-file as
          a PDF with its own editorial theme.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24">
        <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
          {SERVICES.map((s, i) => (
            <Link
              key={s.slug}
              to="/portfolio/$service"
              params={{ service: s.slug }}
              className="group relative aspect-[4/5] sm:aspect-[5/6] overflow-hidden border border-border/40 hover:border-primary/60 transition-all"
            >
              <PortfolioTile index={i} title={s.title} theme={s.theme} />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute inset-0 p-6 lg:p-8 flex flex-col justify-end">
                <p className="text-xs text-primary tracking-widest mb-2">
                  {String(i + 1).padStart(2, "0")} · {s.theme.toUpperCase()}
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl text-foreground group-hover:gold-shimmer transition-all">
                  {s.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground max-w-xs">{s.short}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs text-primary tracking-widest opacity-80 group-hover:opacity-100">
                  OPEN CASE FILE <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

function PortfolioTile({ index, title, theme }: { index: number; title: string; theme: string }) {
  // Distinct themed visual per service — pure SVG, no images needed
  const variants = [
    // editorial - serif type + frame
    <svg viewBox="0 0 400 500" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill="#0d0d0d" />
      <rect x="20" y="20" width="360" height="460" fill="none" stroke="#c9a84c" strokeWidth="0.5" />
      <text x="200" y="270" textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize="120" fill="#c9a84c" opacity="0.7">W</text>
    </svg>,
    // studio - grid dots
    <svg viewBox="0 0 400 500" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill="#1a1a1a" />
      {Array.from({length:60}).map((_,i)=>(<circle key={i} cx={(i%6)*70+50} cy={Math.floor(i/6)*50+40} r="3" fill="#f0d78c" opacity={0.2 + (i%6)*0.1}/>))}
    </svg>,
    // neon - gradient rings
    <svg viewBox="0 0 400 500" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill="#0d0d0d" />
      {[60,100,150,200,250,300].map(r=>(<circle key={r} cx="200" cy="250" r={r} fill="none" stroke="#c9a84c" strokeWidth="0.5" opacity={0.6 - r/600}/>))}
    </svg>,
    // magazine - bold serif initial
    <svg viewBox="0 0 400 500" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill="#ece4d3" />
      <text x="200" y="320" textAnchor="middle" fontFamily="serif" fontSize="280" fill="#1a1a1a">B</text>
      <text x="200" y="60" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fill="#c9a84c" letterSpacing="6">VOLUME 01</text>
    </svg>,
    // poster - stripes
    <svg viewBox="0 0 400 500" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill="#0d0d0d" />
      {Array.from({length:8}).map((_,i)=>(<rect key={i} x="40" y={50+i*52} width="320" height="2" fill="#f0d78c" opacity={0.3+i*0.08}/>))}
      <text x="200" y="280" textAnchor="middle" fontFamily="sans-serif" fontWeight="bold" fontSize="80" fill="#c9a84c" letterSpacing="-2">MOTION</text>
    </svg>,
    // minimal - single line
    <svg viewBox="0 0 400 500" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill="#ffffff" />
      <line x1="40" y1="250" x2="360" y2="250" stroke="#1a1a1a" strokeWidth="1" />
      <circle cx="200" cy="250" r="60" fill="none" stroke="#c9a84c" strokeWidth="1" />
    </svg>,
    // noir - moon
    <svg viewBox="0 0 400 500" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill="#0d0d0d" />
      <defs><radialGradient id={`g${index}`}><stop offset="0%" stopColor="#f0d78c"/><stop offset="100%" stopColor="#c9a84c" stopOpacity="0"/></radialGradient></defs>
      <circle cx="200" cy="200" r="100" fill={`url(#g${index})`} opacity="0.7"/>
      <circle cx="200" cy="200" r="80" fill="#0d0d0d"/>
      <circle cx="220" cy="190" r="80" fill="#c9a84c"/>
    </svg>,
  ];
  return <div className="absolute inset-0">{variants[index % variants.length]}</div>;
}
