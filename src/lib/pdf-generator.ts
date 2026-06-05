import jsPDF from "jspdf";
import type { Service } from "@/lib/site-data";
import { SITE } from "@/lib/site-data";

type Theme = Service["theme"];

const HEX = {
  bg: "#0d0d0d",
  ink: "#1a1a1a",
  gold: "#c9a84c",
  goldSoft: "#f0d78c",
  paper: "#f7f3ea",
  cream: "#ece4d3",
  white: "#ffffff",
  charcoal: "#2a2a2a",
};

interface ThemeStyle {
  bg: string;
  fg: string;
  accent: string;
  muted: string;
  display: "times" | "helvetica" | "courier";
  body: "times" | "helvetica" | "courier";
  label: string;
}

const THEMES: Record<Theme, ThemeStyle> = {
  noir: { bg: HEX.bg, fg: HEX.paper, accent: HEX.gold, muted: "#8a8a8a", display: "times", body: "helvetica", label: "NOIR EDITION" },
  editorial: { bg: HEX.paper, fg: HEX.ink, accent: HEX.gold, muted: "#6a6a6a", display: "times", body: "times", label: "EDITORIAL" },
  neon: { bg: HEX.bg, fg: HEX.goldSoft, accent: HEX.gold, muted: "#9a9a9a", display: "helvetica", body: "helvetica", label: "PERFORMANCE" },
  minimal: { bg: HEX.white, fg: HEX.ink, accent: HEX.charcoal, muted: "#777777", display: "helvetica", body: "helvetica", label: "MINIMAL" },
  magazine: { bg: HEX.cream, fg: HEX.ink, accent: HEX.gold, muted: "#5a5a5a", display: "times", body: "helvetica", label: "VOLUME 01" },
  studio: { bg: HEX.ink, fg: HEX.paper, accent: HEX.goldSoft, muted: "#9a9a9a", display: "helvetica", body: "helvetica", label: "STUDIO" },
  poster: { bg: HEX.bg, fg: HEX.paper, accent: HEX.gold, muted: "#888888", display: "helvetica", body: "helvetica", label: "POSTER CUT" },
};

export function downloadServicePDF(service: Service) {
  const t = THEMES[service.theme];
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();

  const fillBg = () => {
    doc.setFillColor(t.bg);
    doc.rect(0, 0, W, H, "F");
  };

  // ===== COVER =====
  fillBg();

  // Decorative frame
  doc.setDrawColor(t.accent);
  doc.setLineWidth(0.5);
  doc.rect(28, 28, W - 56, H - 56);

  // Top label bar
  doc.setFont(t.body, "normal");
  doc.setFontSize(8);
  doc.setTextColor(t.accent);
  doc.text(t.label, 50, 60, { charSpace: 3 });
  doc.text(`MMXXV`, W - 50, 60, { align: "right", charSpace: 3 });

  // Brand monogram
  doc.setFont(t.display, "italic");
  doc.setFontSize(14);
  doc.setTextColor(t.fg);
  doc.text("Dr. Moonlight", 50, 100);

  // Hairline rule
  doc.setDrawColor(t.accent);
  doc.setLineWidth(0.3);
  doc.line(50, 115, W - 50, 115);

  // Service section label
  doc.setFont(t.body, "normal");
  doc.setFontSize(9);
  doc.setTextColor(t.muted);
  doc.text("PORTFOLIO · CASE FILE", 50, H / 2 - 80, { charSpace: 2 });

  // Big title
  doc.setFont(t.display, "normal");
  doc.setFontSize(54);
  doc.setTextColor(t.fg);
  const titleLines = doc.splitTextToSize(service.title, W - 100);
  doc.text(titleLines, 50, H / 2 - 30);

  // Subtitle
  doc.setFont(t.body, "italic");
  doc.setFontSize(13);
  doc.setTextColor(t.accent);
  const shortLines = doc.splitTextToSize(service.short, W - 100);
  doc.text(shortLines, 50, H / 2 + 30 + titleLines.length * 18);

  // Bottom block
  doc.setDrawColor(t.accent);
  doc.line(50, H - 130, W - 50, H - 130);
  doc.setFont(t.body, "normal");
  doc.setFontSize(8);
  doc.setTextColor(t.muted);
  doc.text("PREPARED BY", 50, H - 110, { charSpace: 2 });
  doc.text("CONTACT", W / 2, H - 110, { charSpace: 2 });
  doc.text("EDITION", W - 50, H - 110, { charSpace: 2, align: "right" });

  doc.setFont(t.display, "italic");
  doc.setFontSize(11);
  doc.setTextColor(t.fg);
  doc.text("Ezulu C. Miracle", 50, H - 92);
  doc.text(SITE.email, W / 2, H - 92);
  doc.text(t.label, W - 50, H - 92, { align: "right" });

  // ===== PAGE 2 — OVERVIEW =====
  doc.addPage();
  fillBg();
  doc.setDrawColor(t.accent);
  doc.rect(28, 28, W - 56, H - 56);

  pageHeader(doc, t, service.title, "OVERVIEW · 01");

  doc.setFont(t.display, "normal");
  doc.setFontSize(28);
  doc.setTextColor(t.fg);
  doc.text("The Practice", 50, 180);

  doc.setFont(t.body, "normal");
  doc.setFontSize(11);
  doc.setTextColor(t.fg);
  const descLines = doc.splitTextToSize(service.description, W - 100);
  doc.text(descLines, 50, 215, { lineHeightFactor: 1.6 });

  // Deliverables
  let y = 215 + descLines.length * 16 + 50;
  doc.setFont(t.display, "italic");
  doc.setFontSize(20);
  doc.setTextColor(t.accent);
  doc.text("What's Included", 50, y);
  y += 25;
  doc.setDrawColor(t.accent);
  doc.line(50, y, 150, y);
  y += 25;

  doc.setFont(t.body, "normal");
  doc.setFontSize(11);
  doc.setTextColor(t.fg);
  service.deliverables.forEach((d, i) => {
    doc.setTextColor(t.accent);
    doc.text(String(i + 1).padStart(2, "0"), 50, y);
    doc.setTextColor(t.fg);
    doc.text(d, 90, y);
    y += 22;
  });

  pageFooter(doc, t);

  // ===== PAGE 3 — SELECTED WORK =====
  doc.addPage();
  fillBg();
  doc.setDrawColor(t.accent);
  doc.rect(28, 28, W - 56, H - 56);
  pageHeader(doc, t, service.title, "SELECTED WORK · 02");

  doc.setFont(t.display, "normal");
  doc.setFontSize(28);
  doc.setTextColor(t.fg);
  doc.text("Selected Work", 50, 180);

  let py = 220;
  service.projects.forEach((p, idx) => {
    doc.setDrawColor(t.accent);
    doc.setLineWidth(0.3);
    doc.line(50, py, W - 50, py);
    py += 24;

    doc.setFont(t.body, "normal");
    doc.setFontSize(8);
    doc.setTextColor(t.accent);
    doc.text(`CASE ${String(idx + 1).padStart(2, "0")}`, 50, py, { charSpace: 2 });
    doc.text(p.tags.join("  ·  ").toUpperCase(), W - 50, py, { align: "right", charSpace: 1 });
    py += 18;

    doc.setFont(t.display, "normal");
    doc.setFontSize(22);
    doc.setTextColor(t.fg);
    doc.text(p.title, 50, py);
    py += 22;

    doc.setFont(t.body, "italic");
    doc.setFontSize(10);
    doc.setTextColor(t.muted);
    doc.text(`for ${p.client}`, 50, py);
    py += 22;

    doc.setFont(t.body, "normal");
    doc.setFontSize(10.5);
    doc.setTextColor(t.fg);
    const sumLines = doc.splitTextToSize(p.summary, W - 100);
    doc.text(sumLines, 50, py, { lineHeightFactor: 1.5 });
    py += sumLines.length * 14 + 28;
  });

  pageFooter(doc, t);

  // ===== PAGE 4 — ENGAGEMENT =====
  doc.addPage();
  fillBg();
  doc.setDrawColor(t.accent);
  doc.rect(28, 28, W - 56, H - 56);
  pageHeader(doc, t, service.title, "ENGAGEMENT · 03");

  doc.setFont(t.display, "italic");
  doc.setFontSize(36);
  doc.setTextColor(t.fg);
  doc.text("Let's build", 50, H / 2 - 40);
  doc.setFont(t.display, "italic");
  doc.setTextColor(t.accent);
  doc.text("something worth keeping.", 50, H / 2 + 5);

  doc.setDrawColor(t.accent);
  doc.line(50, H / 2 + 40, W - 50, H / 2 + 40);

  doc.setFont(t.body, "normal");
  doc.setFontSize(9);
  doc.setTextColor(t.muted);
  doc.text("EMAIL", 50, H / 2 + 70, { charSpace: 2 });
  doc.text("WHATSAPP", 50, H / 2 + 110, { charSpace: 2 });
  doc.text("WEB", 50, H / 2 + 150, { charSpace: 2 });

  doc.setFont(t.body, "normal");
  doc.setFontSize(13);
  doc.setTextColor(t.fg);
  doc.text(SITE.email, 160, H / 2 + 70);
  doc.text(SITE.phone, 160, H / 2 + 110);
  doc.text("@bhigmoonlight", 160, H / 2 + 150);

  pageFooter(doc, t);

  doc.save(`Dr-Moonlight-${service.slug}.pdf`);
}

function pageHeader(doc: jsPDF, t: ThemeStyle, title: string, section: string) {
  const W = doc.internal.pageSize.getWidth();
  doc.setFont(t.body, "normal");
  doc.setFontSize(8);
  doc.setTextColor(t.accent);
  doc.text("DR. MOONLIGHT", 50, 60, { charSpace: 3 });
  doc.text(section, W - 50, 60, { align: "right", charSpace: 2 });
  doc.setFont(t.display, "italic");
  doc.setFontSize(11);
  doc.setTextColor(t.fg);
  doc.text(title, 50, 100);
  doc.setDrawColor(t.accent);
  doc.setLineWidth(0.3);
  doc.line(50, 115, W - 50, 115);
}

function pageFooter(doc: jsPDF, t: ThemeStyle) {
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  doc.setDrawColor(t.accent);
  doc.setLineWidth(0.3);
  doc.line(50, H - 60, W - 50, H - 60);
  doc.setFont(t.body, "normal");
  doc.setFontSize(8);
  doc.setTextColor(t.muted);
  doc.text("drmoonlight001@gmail.com", 50, H - 45, { charSpace: 1 });
  doc.text(t.label, W - 50, H - 45, { align: "right", charSpace: 2 });
}
