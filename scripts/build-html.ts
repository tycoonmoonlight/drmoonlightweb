#!/usr/bin/env bun
// Build static HTML/CSS/JS version of Dr. Moonlight site
import { mkdirSync, writeFileSync, copyFileSync, rmSync, existsSync } from "fs";
import { join } from "path";
import { SERVICES, PARTNERSHIPS, SITE, WHATSAPP_URL } from "../src/lib/site-data";
import { PRODUCTS } from "../src/lib/products-data";
import { GALLERY, GALLERY_CATEGORIES } from "../src/lib/gallery-data";

const OUT = "/mnt/documents/dr-moonlight-html";
if (existsSync(OUT)) rmSync(OUT, { recursive: true });
mkdirSync(OUT, { recursive: true });
mkdirSync(join(OUT, "assets"), { recursive: true });
mkdirSync(join(OUT, "portfolio"), { recursive: true });

// Copy images
copyFileSync("src/assets/hero-moonlight.jpg", join(OUT, "assets/hero-moonlight.jpg"));
copyFileSync("src/assets/about-portrait.jpg", join(OUT, "assets/about-portrait.jpg"));

const waNumber = SITE.phone.replace(/\D/g, "");
const buyWhatsApp = (name: string, price: number, category: string) =>
  `https://wa.me/${waNumber}?text=${encodeURIComponent(
    `Hi Dr. Moonlight, I'd like to purchase the following digital product:\n\n• Product: ${name}\n• Category: ${category}\n• Price: $${price} USD\n\nPlease share payment details and next steps. Thank you!`
  )}`;

const navLinks = [
  { href: "/index.html", label: "Home", key: "home" },
  { href: "/portfolio.html", label: "Portfolio", key: "portfolio" },
  { href: "/projects.html", label: "Projects", key: "projects" },
  { href: "/gallery.html", label: "Gallery", key: "gallery" },
  { href: "/shop.html", label: "Shop", key: "shop" },
  { href: "/about.html", label: "About", key: "about" },
  { href: "/contact.html", label: "Contact", key: "contact" },
];

const layout = (
  title: string,
  description: string,
  active: string,
  body: string,
  basePath = ""
) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${title}</title>
<meta name="description" content="${description}" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${description}" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Work+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="${basePath}styles.css" />
</head>
<body>
<header class="nav">
  <div class="nav-inner">
    <a href="${basePath}index.html" class="brand">Dr. <span class="shimmer">Moonlight</span></a>
    <nav class="nav-links">
      ${navLinks.map(l => `<a href="${basePath}${l.href.slice(1)}" class="${active === l.key ? "active" : ""}">${l.label}</a>`).join("")}
      <a class="btn btn-outline" href="${WHATSAPP_URL}" target="_blank" rel="noreferrer">Hire Me</a>
    </nav>
    <button class="nav-toggle" aria-label="Menu" onclick="document.body.classList.toggle('nav-open')">☰</button>
  </div>
  <div class="nav-mobile">
    ${navLinks.map(l => `<a href="${basePath}${l.href.slice(1)}">${l.label}</a>`).join("")}
    <a class="btn btn-outline" href="${WHATSAPP_URL}" target="_blank" rel="noreferrer">Hire Me</a>
  </div>
</header>
<main>${body}</main>
<footer class="footer">
  <div class="container footer-grid">
    <div class="footer-brand">
      <h3>Dr. <span class="shimmer">Moonlight</span></h3>
      <p>${SITE.tagline} Building brands, artists and digital experiences that move people.</p>
    </div>
    <div>
      <h4>Navigate</h4>
      <ul>
        ${navLinks.map(l => `<li><a href="${basePath}${l.href.slice(1)}">${l.label}</a></li>`).join("")}
      </ul>
    </div>
    <div>
      <h4>Connect</h4>
      <ul>
        <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
        <li><a href="${WHATSAPP_URL}" target="_blank">WhatsApp · ${SITE.phone}</a></li>
        <li><a href="${SITE.socials.instagram}" target="_blank">Instagram · @bhigmoonlight</a></li>
        <li><a href="${SITE.socials.tiktok}" target="_blank">TikTok · @bhigmoonlight</a></li>
        <li><a href="${SITE.socials.x}" target="_blank">X · @bhigmoonlight</a></li>
        <li><a href="${SITE.socials.linkedin}" target="_blank">LinkedIn · Dr. Ezulu Miracle</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">© ${new Date().getFullYear()} Dr. Moonlight · ${SITE.fullName}</div>
</footer>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<script src="${basePath}script.js"></script>
</body>
</html>`;

// ===== HOME =====
const home = `
<section class="hero">
  <img class="hero-bg" src="assets/hero-moonlight.jpg" alt="Dr. Moonlight" />
  <div class="hero-overlay"></div>
  <div class="container hero-content">
    <p class="eyebrow">· Dr. Ezulu Miracle · Est. Moonlight</p>
    <h1 class="display">Vet by training.<br/><em class="shimmer">Creative</em> by craft.</h1>
    <p class="lead">I build brands, websites, content systems and music careers for founders, creators and artists who refuse to be ordinary.</p>
    <div class="cta-row">
      <a class="btn btn-primary" href="${WHATSAPP_URL}" target="_blank" rel="noreferrer">💬 Start a Project ↗</a>
      <a class="btn btn-outline" href="portfolio.html">See Portfolio →</a>
    </div>
    <div class="services-strip">
      ${["Web Dev","Brand Strategy","Digital Marketing","2D Animation","Artist Mgmt"].map(s=>`<span>${s}</span>`).join('<span class="dot">·</span>')}
    </div>
  </div>
</section>
<div class="marquee-strip container-wide">
  <p class="quote">"Light moves where it's needed."</p>
  <p class="eyebrow">Available worldwide · Remote · UK based</p>
</div>
<section class="container section">
  <div class="split">
    <div class="sticky-col">
      <p class="eyebrow">01 · The Practice</p>
      <h2 class="display-md">Seven services. <em class="shimmer">One studio.</em></h2>
      <p class="muted">From the first line of code to the final mix — a tight, opinionated creative practice led personally by Dr. Moonlight.</p>
      <a class="link" href="portfolio.html">View full portfolio →</a>
    </div>
    <div class="services-grid">
      ${SERVICES.map((s,i)=>`
        <a class="service-card" href="portfolio/${s.slug}.html">
          <span class="num">${String(i+1).padStart(2,"0")}</span>
          <h3>${s.title}</h3>
          <p>${s.short}</p>
          <span class="see">See work ↗</span>
        </a>
      `).join("")}
    </div>
  </div>
</section>
<section class="cta-section">
  <div class="container center">
    <p class="eyebrow">02 · Engage</p>
    <h2 class="display">Let's build something <em class="shimmer">worth keeping.</em></h2>
    <p class="muted">Click below — it opens straight to my WhatsApp with a brief ready to fill.</p>
    <a class="btn btn-primary" href="${WHATSAPP_URL}" target="_blank">💬 Start a Project on WhatsApp ↗</a>
  </div>
</section>`;

// ===== PORTFOLIO INDEX =====
const tileVariants = (i: number) => {
  const v = [
    `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><rect width="400" height="500" fill="#0d0d0d"/><rect x="20" y="20" width="360" height="460" fill="none" stroke="#c9a84c" stroke-width="0.5"/><text x="200" y="290" text-anchor="middle" font-family="serif" font-style="italic" font-size="180" fill="#c9a84c" opacity="0.6">W</text></svg>`,
    `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><rect width="400" height="500" fill="#1a1a1a"/>${Array.from({length:60}).map((_,j)=>`<circle cx="${(j%6)*70+50}" cy="${Math.floor(j/6)*50+40}" r="3" fill="#f0d78c" opacity="${0.2+(j%6)*0.1}"/>`).join("")}</svg>`,
    `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><rect width="400" height="500" fill="#0d0d0d"/>${[60,100,150,200,250,300].map(r=>`<circle cx="200" cy="250" r="${r}" fill="none" stroke="#c9a84c" stroke-width="0.5" opacity="${0.6 - r/600}"/>`).join("")}</svg>`,
    `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><rect width="400" height="500" fill="#ece4d3"/><text x="200" y="340" text-anchor="middle" font-family="serif" font-size="320" fill="#1a1a1a">B</text><text x="200" y="60" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#c9a84c" letter-spacing="6">VOLUME 01</text></svg>`,
    `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><rect width="400" height="500" fill="#0d0d0d"/>${Array.from({length:8}).map((_,j)=>`<rect x="40" y="${50+j*52}" width="320" height="2" fill="#f0d78c" opacity="${0.3+j*0.08}"/>`).join("")}<text x="200" y="290" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="80" fill="#c9a84c" letter-spacing="-2">MOTION</text></svg>`,
    `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><rect width="400" height="500" fill="#ffffff"/><line x1="40" y1="250" x2="360" y2="250" stroke="#1a1a1a" stroke-width="1"/><circle cx="200" cy="250" r="60" fill="none" stroke="#c9a84c" stroke-width="1"/></svg>`,
    `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><rect width="400" height="500" fill="#0d0d0d"/><defs><radialGradient id="g${i}"><stop offset="0%" stop-color="#f0d78c"/><stop offset="100%" stop-color="#c9a84c" stop-opacity="0"/></radialGradient></defs><circle cx="200" cy="200" r="100" fill="url(#g${i})" opacity="0.7"/><circle cx="200" cy="200" r="80" fill="#0d0d0d"/><circle cx="220" cy="190" r="80" fill="#c9a84c"/></svg>`,
  ];
  return v[i % v.length];
};

const portfolioPage = `
<section class="container section-sm">
  <p class="eyebrow">The Portfolio</p>
  <h1 class="display">Seven crafts. <em class="shimmer">One signature.</em></h1>
  <p class="lead">Choose a discipline to see selected work, deliverables, and download the full case-file as a PDF with its own editorial theme.</p>
</section>
<section class="container">
  <div class="portfolio-grid">
    ${SERVICES.map((s,i)=>`
      <a class="portfolio-tile" href="portfolio/${s.slug}.html">
        <div class="tile-art">${tileVariants(i)}</div>
        <div class="tile-overlay"></div>
        <div class="tile-content">
          <p class="eyebrow">${String(i+1).padStart(2,"0")} · ${s.theme.toUpperCase()}</p>
          <h2>${s.title}</h2>
          <p>${s.short}</p>
          <span class="see">OPEN CASE FILE ↗</span>
        </div>
      </a>
    `).join("")}
  </div>
</section>`;

// ===== SERVICE PAGES =====
const servicePage = (s: typeof SERVICES[number]) => `
<section class="container section-sm">
  <div class="row-between">
    <a class="link-back" href="../portfolio.html">← All portfolios</a>
    <button class="btn btn-primary" onclick="downloadPDF('${s.slug}')">⬇ Download Portfolio (PDF)</button>
  </div>
  <p class="eyebrow">Case File · ${s.theme.toUpperCase()} Edition</p>
  <h1 class="display">${s.title.split(" ").slice(0,-1).join(" ")} <em class="shimmer">${s.title.split(" ").slice(-1)[0]}</em></h1>
  <p class="lead">${s.description}</p>
</section>
<section class="deliverables-section">
  <div class="container">
    <div class="split">
      <div>
        <p class="eyebrow">01 · Scope</p>
        <h2 class="display-md">What's included</h2>
      </div>
      <ul class="deliverables">
        ${s.deliverables.map(d=>`<li>✓ ${d}</li>`).join("")}
      </ul>
    </div>
  </div>
</section>
<section class="container section">
  <p class="eyebrow">02 · Selected Work</p>
  <h2 class="display-md">Recent case studies</h2>
  <div class="cases">
    ${s.projects.map((p,i)=>`
      <div class="case">
        <span class="case-num">${String(i+1).padStart(2,"0")}</span>
        <div class="case-body">
          <h3>${p.title}</h3>
          <p class="case-client">for ${p.client}</p>
          <p>${p.summary}</p>
        </div>
        <div class="case-tags">${p.tags.map(t=>`<span>${t}</span>`).join("")}</div>
      </div>
    `).join("")}
  </div>
</section>
<section class="cta-section">
  <div class="container center">
    <h2 class="display">Bring your <em class="shimmer">${s.title.toLowerCase()}</em> brief.</h2>
    <div class="cta-row center">
      <a class="btn btn-primary" href="${WHATSAPP_URL}" target="_blank">💬 Start a Project</a>
      <button class="btn btn-outline" onclick="downloadPDF('${s.slug}')">⬇ Download as PDF</button>
    </div>
  </div>
</section>`;

// ===== PROJECTS =====
const allProjects = SERVICES.flatMap(s => s.projects.map(p => ({ ...p, service: s.title })));
const projectsPage = `
<section class="container section-sm">
  <p class="eyebrow">02 · Projects</p>
  <h1 class="display">The work, <em class="shimmer">in motion.</em></h1>
  <p class="lead">A live index of brands, artists and companies I'm currently building with — across clinical, creative and commercial work.</p>
</section>
<section class="deliverables-section">
  <div class="container">
    <p class="eyebrow">Active partnerships</p>
    <div class="partners-grid">
      ${PARTNERSHIPS.map(p=>`
        <div class="partner-card">
          <p class="eyebrow">${p.role.toUpperCase()}</p>
          <h3>${p.name}</h3>
          <p>${p.description}</p>
        </div>
      `).join("")}
    </div>
  </div>
</section>
<section class="container section">
  <div class="row-between">
    <div>
      <p class="eyebrow">All case studies</p>
      <h2 class="display-md">Selected projects</h2>
    </div>
    <p class="muted">${allProjects.length} projects · 7 disciplines</p>
  </div>
  <div class="projects-grid">
    ${allProjects.map(p=>`
      <article class="project-card">
        <p class="eyebrow">${p.service}</p>
        <h3>${p.title}</h3>
        <p class="case-client">for ${p.client}</p>
        <p>${p.summary}</p>
        <div class="tag-row">${p.tags.map(t=>`<span>· ${t}</span>`).join("")}</div>
      </article>
    `).join("")}
  </div>
</section>
<section class="cta-section">
  <div class="container center">
    <h2 class="display">Add your name <em class="shimmer">to the index.</em></h2>
    <a class="btn btn-primary" href="${WHATSAPP_URL}" target="_blank">💬 Start a Project ↗</a>
  </div>
</section>`;

// ===== ABOUT =====
const aboutPage = `
<section class="container section-sm about-grid">
  <div>
    <div class="portrait"><img src="assets/about-portrait.jpg" alt="Dr. Moonlight"/></div>
    <p class="eyebrow">Dr. Ezulu C. Miracle · Moonlight</p>
  </div>
  <div>
    <p class="eyebrow">03 · About</p>
    <h1 class="display">Two practices. <em class="shimmer">One philosophy.</em></h1>
    <div class="prose">
      <p>I'm <strong>Ezulu Chukwuemerie Miracle</strong> — most people know me as <em>Moonlight</em>, or <em>Dr. Moonlight</em>. By profession I'm a veterinary doctor. By calling, I'm a builder of brands, websites, content, and music careers.</p>
      <p>The bridge between those worlds is the same instinct: care for the living thing in front of you, diagnose what's wrong, prescribe what's right, and follow through with precision. Whether it's an animal or a brand, the discipline is identical.</p>
      <p>Through the Moonlight practice I work with founders, creators and artists who want their identity, voice and digital presence handled with the same rigour a clinician brings to surgery — calm, methodical, and uncompromising about quality.</p>
    </div>
    <div class="disciplines">
      <p class="eyebrow">Disciplines</p>
      <div class="disc-grid">
        ${["Veterinary Medicine","Brand Strategy","Web Development","Social Media Management","Digital Marketing","2D Animation","Video & Graphics","Artist Management"].map(d=>`<p>· ${d}</p>`).join("")}
      </div>
    </div>
    <div class="contact-card">
      <p class="eyebrow">Direct contact</p>
      <div class="contact-grid">
        <a href="mailto:${SITE.email}">✉ ${SITE.email}</a>
        <a href="${WHATSAPP_URL}" target="_blank">💬 ${SITE.phone}</a>
        <a href="${SITE.socials.instagram}" target="_blank">📷 @bhigmoonlight</a>
        <a href="${SITE.socials.linkedin}" target="_blank">in Dr. Ezulu Miracle</a>
      </div>
    </div>
  </div>
</section>`;

// ===== SHOP =====
const shopPage = `
<section class="container section-sm">
  <p class="eyebrow">· Digital Shop</p>
  <h1 class="display">Built once. <em class="shimmer">Yours forever.</em></h1>
  <p class="lead">Templates, playbooks and packs distilled from real client work. All prices in USD. Click <strong>Buy on WhatsApp</strong> — a prefilled message with the product details opens automatically.</p>
</section>
<section class="container section">
  <div class="products-grid">
    ${PRODUCTS.map(p=>`
      <article class="product-card">
        <p class="eyebrow">${p.category.toUpperCase()}</p>
        <h2>${p.name}</h2>
        <p class="case-client">${p.tagline}</p>
        <p>${p.description}</p>
        ${p.features?`<ul class="features">${p.features.map(f=>`<li>✓ ${f}</li>`).join("")}</ul>`:""}
        <div class="product-foot">
          <div>
            <p class="price">$${p.priceUsd}</p>
            <p class="eyebrow">One-time · USD</p>
          </div>
          <a class="btn btn-primary" href="${buyWhatsApp(p.name, p.priceUsd, p.category)}" target="_blank" rel="noreferrer">Buy on WhatsApp ↗</a>
        </div>
      </article>
    `).join("")}
  </div>
</section>`;

// ===== GALLERY =====
const galleryPage = `
<section class="container section-sm">
  <p class="eyebrow">· Gallery</p>
  <h1 class="display">A visual <em class="shimmer">archive.</em></h1>
  <p class="lead">Selected stills from self, work, art, tech and digital projects.</p>
  <div class="gallery-filters">
    ${GALLERY_CATEGORIES.map(c=>`<button data-cat="${c.value}" class="gallery-filter${c.value==="all"?" active":""}">${c.label}</button>`).join("")}
  </div>
</section>
<section class="container section">
  <div class="gallery-grid" id="galleryGrid">
    ${GALLERY.map(g=>`
      <figure class="gallery-item" data-cat="${g.category}">
        <img src="${g.src.startsWith('/')?g.src.slice(1):g.src}" alt="${g.title}" loading="lazy"/>
        <figcaption><strong>${g.title}</strong>${g.caption?` — ${g.caption}`:""}</figcaption>
      </figure>
    `).join("")}
  </div>
</section>`;

// ===== CONTACT =====
const contactPage = `
<section class="container section-sm">
  <p class="eyebrow">· Contact</p>
  <h1 class="display">Let's <em class="shimmer">talk.</em></h1>
  <p class="lead">The fastest way to reach me is WhatsApp. Or send an email and I'll reply within 24 hours.</p>
  <div class="contact-grid-big">
    <a class="btn btn-primary" href="${WHATSAPP_URL}" target="_blank">💬 WhatsApp · ${SITE.phone}</a>
    <a class="btn btn-outline" href="mailto:${SITE.email}">✉ ${SITE.email}</a>
  </div>
  <form class="contact-form" onsubmit="event.preventDefault(); const f=event.target; const msg=encodeURIComponent('Hi Dr. Moonlight, my name is '+f.name.value+'. '+f.message.value+' — '+f.email.value); window.open('https://wa.me/${waNumber}?text='+msg,'_blank');">
    <label>Your name<input name="name" required maxlength="120"/></label>
    <label>Email<input name="email" type="email" required maxlength="160"/></label>
    <label>Message<textarea name="message" rows="6" required maxlength="2000"></textarea></label>
    <button class="btn btn-primary" type="submit">Send via WhatsApp ↗</button>
  </form>
</section>`;

// Write pages
writeFileSync(join(OUT, "index.html"), layout("Dr. Moonlight — Creative Studio of Ezulu Miracle", "Veterinarian, brand strategist, web developer and creative.", "home", home));
writeFileSync(join(OUT, "portfolio.html"), layout("Portfolio — Dr. Moonlight", "Selected work across web, brand, marketing, animation, video and artist management.", "portfolio", portfolioPage));
writeFileSync(join(OUT, "projects.html"), layout("Projects & Partnerships — Dr. Moonlight", "Active brand and artist partnerships.", "projects", projectsPage));
writeFileSync(join(OUT, "about.html"), layout("About — Dr. Moonlight", "Ezulu Miracle — veterinarian and creative director.", "about", aboutPage));
writeFileSync(join(OUT, "shop.html"), layout("Shop — Digital Products by Dr. Moonlight", "Digital templates, guides and asset packs. Priced in USD. Buy via WhatsApp.", "shop", shopPage));
writeFileSync(join(OUT, "gallery.html"), layout("Gallery — Dr. Moonlight", "Selected images: self, work, art, tech and digital.", "gallery", galleryPage));
writeFileSync(join(OUT, "contact.html"), layout("Contact — Dr. Moonlight", "Reach Dr. Moonlight via WhatsApp or email.", "contact", contactPage));

for (const s of SERVICES) {
  writeFileSync(
    join(OUT, "portfolio", `${s.slug}.html`),
    layout(`${s.title} — Dr. Moonlight`, s.short, "portfolio", servicePage(s), "../")
  );
}

// ===== STYLES =====
writeFileSync(join(OUT, "styles.css"), `
:root{--bg:#0d0d0d;--fg:#ece4d3;--muted:#9a9388;--primary:#c9a84c;--primary-glow:#f0d78c;--card:#161616;--border:#2a2620}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--fg);font-family:'Work Sans',system-ui,sans-serif;line-height:1.6;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
img{max-width:100%;display:block}
.container{max-width:1200px;margin:0 auto;padding:0 24px}
.container-wide{max-width:1400px;margin:0 auto;padding:0 24px}
.section{padding:80px 0}
.section-sm{padding:120px 0 40px}
.center{text-align:center}
.muted{color:var(--muted)}
.eyebrow{font-size:11px;letter-spacing:.3em;text-transform:uppercase;color:var(--primary);margin-bottom:16px}
.display,.display-md{font-family:'Instrument Serif',serif;font-weight:400;line-height:1.05;letter-spacing:-.02em}
.display{font-size:clamp(40px,7vw,88px)}
.display-md{font-size:clamp(32px,4.5vw,56px)}
.lead{font-size:18px;color:var(--muted);max-width:640px;margin-top:20px}
.shimmer{background:linear-gradient(120deg,var(--primary),var(--primary-glow),var(--primary));-webkit-background-clip:text;background-clip:text;color:transparent}
em{font-style:italic}
.btn{display:inline-flex;align-items:center;gap:8px;padding:14px 24px;border-radius:2px;font-size:14px;letter-spacing:.05em;cursor:pointer;border:1px solid transparent;transition:all .2s}
.btn-primary{background:var(--primary);color:#0d0d0d}
.btn-primary:hover{background:var(--primary-glow)}
.btn-outline{border-color:var(--border);color:var(--fg)}
.btn-outline:hover{border-color:var(--primary)}
.cta-row{display:flex;gap:16px;flex-wrap:wrap;margin-top:32px}
.cta-row.center{justify-content:center}
.link{color:var(--primary);border-bottom:1px solid var(--primary);padding-bottom:2px}
.link-back{color:var(--muted);font-size:14px}
.row-between{display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap;margin-bottom:24px}
.nav{position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(13,13,13,.85);backdrop-filter:blur(12px);border-bottom:1px solid var(--border)}
.nav-inner{max-width:1400px;margin:0 auto;padding:18px 24px;display:flex;justify-content:space-between;align-items:center}
.brand{font-family:'Instrument Serif',serif;font-size:22px}
.nav-links{display:flex;gap:24px;align-items:center}
.nav-links a{font-size:13px;letter-spacing:.05em;color:var(--muted);transition:color .2s}
.nav-links a:hover,.nav-links a.active{color:var(--primary)}
.nav-toggle{display:none;background:none;border:none;color:var(--fg);font-size:24px;cursor:pointer}
.nav-mobile{display:none;flex-direction:column;padding:16px 24px;border-top:1px solid var(--border);background:var(--bg);gap:12px}
.nav-mobile a{font-size:14px;color:var(--muted)}
body.nav-open .nav-mobile{display:flex}
@media (max-width:960px){.nav-links{display:none}.nav-toggle{display:block}}
main{min-height:60vh}
.hero{position:relative;min-height:90vh;display:flex;align-items:center;overflow:hidden}
.hero-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.35}
.hero-overlay{position:absolute;inset:0;background:linear-gradient(180deg,rgba(13,13,13,.7),rgba(13,13,13,.95))}
.hero-content{position:relative;padding-top:120px;padding-bottom:60px}
.services-strip{margin-top:48px;display:flex;flex-wrap:wrap;gap:14px;color:var(--muted);font-size:13px;letter-spacing:.1em;text-transform:uppercase}
.services-strip .dot{color:var(--primary)}
.marquee-strip{display:flex;justify-content:space-between;align-items:center;padding:40px 24px;border-top:1px solid var(--border);border-bottom:1px solid var(--border);flex-wrap:wrap;gap:20px}
.quote{font-family:'Instrument Serif',serif;font-style:italic;font-size:24px;color:var(--primary)}
.split{display:grid;grid-template-columns:1fr 1.4fr;gap:60px}
@media (max-width:860px){.split{grid-template-columns:1fr}}
.sticky-col{position:sticky;top:120px;align-self:start}
.services-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:1px;background:var(--border);border:1px solid var(--border)}
@media (max-width:640px){.services-grid{grid-template-columns:1fr}}
.service-card{background:var(--card);padding:32px;display:flex;flex-direction:column;gap:12px;transition:background .2s}
.service-card:hover{background:#1d1a14}
.service-card .num{color:var(--primary);font-size:12px;letter-spacing:.2em}
.service-card h3{font-family:'Instrument Serif',serif;font-size:28px}
.service-card .see{margin-top:auto;color:var(--primary);font-size:12px;letter-spacing:.15em;text-transform:uppercase}
.cta-section{padding:120px 24px;border-top:1px solid var(--border);background:radial-gradient(circle at center, rgba(201,168,76,.08), transparent 60%)}
.portfolio-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:24px;padding-bottom:120px}
.portfolio-tile{position:relative;aspect-ratio:4/5;overflow:hidden;border:1px solid var(--border);display:block}
.tile-art{position:absolute;inset:0}
.tile-art svg{width:100%;height:100%}
.tile-overlay{position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(0,0,0,.92))}
.tile-content{position:absolute;left:0;right:0;bottom:0;padding:28px;color:#fff}
.tile-content h2{font-family:'Instrument Serif',serif;font-size:28px;margin:8px 0}
.tile-content .see{font-size:11px;letter-spacing:.2em;color:var(--primary);margin-top:12px;display:inline-block}
.deliverables-section{padding:60px 0;border-top:1px solid var(--border);border-bottom:1px solid var(--border);background:#111}
.deliverables{list-style:none;display:grid;gap:12px}
.deliverables li{padding:14px 18px;border:1px solid var(--border);color:var(--muted)}
.cases{display:grid;gap:1px;background:var(--border);border:1px solid var(--border);margin-top:24px}
.case{background:var(--card);padding:28px;display:grid;grid-template-columns:60px 1fr auto;gap:24px;align-items:start}
@media (max-width:640px){.case{grid-template-columns:1fr}}
.case-num{color:var(--primary);font-family:'Instrument Serif',serif;font-size:28px}
.case h3{font-size:20px;margin-bottom:4px}
.case-client{color:var(--muted);font-size:13px;margin-bottom:8px}
.case-tags span{display:inline-block;padding:4px 10px;border:1px solid var(--border);font-size:11px;letter-spacing:.1em;margin:2px;color:var(--muted)}
.partners-grid,.projects-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px;margin-top:24px}
.partner-card,.project-card{padding:24px;border:1px solid var(--border);background:var(--card)}
.partner-card h3,.project-card h3{font-family:'Instrument Serif',serif;font-size:22px;margin:10px 0}
.tag-row{margin-top:14px;color:var(--muted);font-size:12px;letter-spacing:.08em;display:flex;flex-wrap:wrap;gap:8px}
.about-grid{display:grid;grid-template-columns:1fr 1.6fr;gap:60px;padding-top:140px}
@media (max-width:860px){.about-grid{grid-template-columns:1fr}}
.portrait{aspect-ratio:3/4;overflow:hidden;border:1px solid var(--border)}
.portrait img{width:100%;height:100%;object-fit:cover}
.prose p{margin-top:16px;color:var(--muted)}
.prose strong{color:var(--fg)}
.disciplines{margin-top:40px}
.disc-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;color:var(--muted);margin-top:12px}
.contact-card{margin-top:40px;padding:24px;border:1px solid var(--border);background:var(--card)}
.contact-grid{display:grid;gap:10px;margin-top:12px;color:var(--primary)}
.contact-grid-big{display:flex;gap:16px;flex-wrap:wrap;margin:32px 0}
.products-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:20px}
.product-card{padding:28px;border:1px solid var(--border);background:var(--card);display:flex;flex-direction:column;gap:10px}
.product-card h2{font-family:'Instrument Serif',serif;font-size:26px}
.features{list-style:none;display:grid;gap:6px;margin-top:8px;color:var(--muted);font-size:14px}
.product-foot{margin-top:auto;padding-top:20px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.price{font-family:'Instrument Serif',serif;font-size:36px;color:var(--fg)}
.gallery-filters{display:flex;gap:8px;flex-wrap:wrap;margin-top:32px}
.gallery-filter{padding:8px 16px;background:transparent;color:var(--muted);border:1px solid var(--border);cursor:pointer;font-size:12px;letter-spacing:.1em;text-transform:uppercase}
.gallery-filter.active,.gallery-filter:hover{border-color:var(--primary);color:var(--primary)}
.gallery-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}
.gallery-item{position:relative;overflow:hidden;border:1px solid var(--border);background:var(--card)}
.gallery-item img{aspect-ratio:4/5;object-fit:cover;width:100%;transition:transform .4s}
.gallery-item:hover img{transform:scale(1.04)}
.gallery-item figcaption{padding:12px;font-size:13px;color:var(--muted)}
.gallery-item.hide{display:none}
.contact-form{margin-top:40px;display:grid;gap:18px;max-width:560px}
.contact-form label{display:grid;gap:6px;font-size:12px;letter-spacing:.15em;text-transform:uppercase;color:var(--muted)}
.contact-form input,.contact-form textarea{background:var(--card);border:1px solid var(--border);color:var(--fg);padding:12px 14px;font:inherit;border-radius:2px}
.contact-form input:focus,.contact-form textarea:focus{outline:none;border-color:var(--primary)}
.footer{border-top:1px solid var(--border);padding:60px 0 24px;margin-top:60px;background:#0a0a0a}
.footer-grid{display:grid;grid-template-columns:2fr 1fr 1.4fr;gap:40px}
@media (max-width:860px){.footer-grid{grid-template-columns:1fr}}
.footer h3{font-family:'Instrument Serif',serif;font-size:24px;margin-bottom:12px}
.footer h4{font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--primary);margin-bottom:14px}
.footer ul{list-style:none;display:grid;gap:8px;color:var(--muted);font-size:14px}
.footer a:hover{color:var(--primary)}
.footer-bottom{max-width:1200px;margin:40px auto 0;padding:20px 24px 0;border-top:1px solid var(--border);color:var(--muted);font-size:12px;text-align:center}
`);

// ===== SCRIPT =====
writeFileSync(join(OUT, "script.js"), `
document.querySelectorAll('.gallery-filter').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.gallery-filter').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    document.querySelectorAll('.gallery-item').forEach(item=>{
      item.classList.toggle('hide', cat!=='all' && item.dataset.cat!==cat);
    });
  });
});
async function downloadPDF(slug){
  if(!window.SERVICES){ await new Promise(r=>{ const s=document.createElement('script'); s.src='services-data.js'; s.onload=r; document.head.appendChild(s); }); }
  const svc = window.SERVICES.find(x=>x.slug===slug);
  if(!svc){ alert('Portfolio not found'); return; }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({unit:'pt',format:'a4'});
  const W = doc.internal.pageSize.getWidth(); let y=60;
  doc.setFont('helvetica','bold'); doc.setFontSize(10); doc.setTextColor(201,168,76);
  doc.text('DR. MOONLIGHT · CASE FILE · '+svc.theme.toUpperCase(), 40, y); y+=30;
  doc.setFont('times','italic'); doc.setFontSize(28); doc.setTextColor(20,20,20);
  doc.text(svc.title, 40, y); y+=24;
  doc.setFont('helvetica','normal'); doc.setFontSize(11); doc.setTextColor(80,80,80);
  doc.text(doc.splitTextToSize(svc.description, W-80), 40, y); y+=80;
  doc.setFont('helvetica','bold'); doc.setFontSize(10); doc.setTextColor(201,168,76);
  doc.text('DELIVERABLES', 40, y); y+=18;
  doc.setFont('helvetica','normal'); doc.setFontSize(11); doc.setTextColor(40,40,40);
  svc.deliverables.forEach(d=>{ doc.text('• '+d, 50, y); y+=16; });
  y+=20;
  doc.setFont('helvetica','bold'); doc.setTextColor(201,168,76); doc.text('SELECTED WORK', 40, y); y+=18;
  doc.setFont('helvetica','normal'); doc.setTextColor(40,40,40);
  svc.projects.forEach(p=>{
    if(y>740){ doc.addPage(); y=60; }
    doc.setFont('times','bold'); doc.setFontSize(13); doc.text(p.title+' — '+p.client, 40, y); y+=16;
    doc.setFont('helvetica','normal'); doc.setFontSize(10); doc.setTextColor(80,80,80);
    doc.text(doc.splitTextToSize(p.summary, W-80), 40, y); y+=40;
    doc.setTextColor(40,40,40);
  });
  doc.save('moonlight-'+slug+'.pdf');
}
window.downloadPDF = downloadPDF;
`);

writeFileSync(join(OUT, "services-data.js"),
  `window.SERVICES = ${JSON.stringify(SERVICES)};\nwindow.SITE = ${JSON.stringify(SITE)};\n`
);

console.log("✓ HTML site written to", OUT);
console.log("  Pages:", 7 + SERVICES.length);
