import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { PageShell } from "@/components/PageShell";
import { sendContactMessage } from "@/lib/contact.functions";
import { SITE, WHATSAPP_URL } from "@/lib/site-data";
import { Mail, MessageCircle, Send, CheckCircle2, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Dr. Moonlight" },
      { name: "description", content: "Start a project with Dr. Moonlight. Send a message, email, or message on WhatsApp." },
      { property: "og:title", content: "Contact Dr. Moonlight" },
      { property: "og:description", content: "Get in touch to start a project — web, brand, marketing, animation, video and artist management." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const send = useServerFn(sendContactMessage);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      subject: String(fd.get("subject") || ""),
      message: String(fd.get("message") || ""),
      website: String(fd.get("website") || ""),
    };
    try {
      await send({ data: payload });
      setStatus("sent");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <PageShell>
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-20">
        <p className="text-xs tracking-[0.3em] text-primary uppercase mb-4">· Get in touch</p>
        <h1 className="font-serif text-5xl sm:text-7xl text-foreground">
          Let&rsquo;s build <span className="italic gold-shimmer">something</span>.
        </h1>
        <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
          Tell me what you&rsquo;re working on. I usually reply within 24 hours.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-32 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1 space-y-6">
          <a href={`mailto:${SITE.email}`} className="flex items-start gap-4 p-5 border border-border/60 rounded-sm hover:border-primary transition-colors">
            <Mail size={18} className="text-primary mt-1" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Email</p>
              <p className="text-sm text-foreground mt-1">{SITE.email}</p>
            </div>
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="flex items-start gap-4 p-5 border border-border/60 rounded-sm hover:border-primary transition-colors">
            <MessageCircle size={18} className="text-primary mt-1" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">WhatsApp</p>
              <p className="text-sm text-foreground mt-1">{SITE.phone}</p>
            </div>
          </a>
        </div>

        <form onSubmit={onSubmit} className="lg:col-span-2 space-y-5 p-8 border border-border/60 rounded-sm bg-card/40 backdrop-blur-sm">
          {/* honeypot */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Name" name="name" required maxLength={100} />
            <Field label="Email" name="email" type="email" required maxLength={255} />
          </div>
          <Field label="Subject" name="subject" required maxLength={160} />
          <div>
            <label className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Message</label>
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={4000}
              rows={6}
              className="mt-2 w-full bg-background/60 border border-border rounded-sm px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none transition-colors resize-y"
              placeholder="What are you trying to build?"
            />
          </div>

          <div className="flex items-center justify-between gap-4 pt-2">
            <div className="text-xs text-muted-foreground">
              {status === "sent" && (
                <span className="inline-flex items-center gap-2 text-primary">
                  <CheckCircle2 size={14} /> Message sent — I&rsquo;ll be in touch.
                </span>
              )}
              {status === "error" && (
                <span className="inline-flex items-center gap-2 text-destructive">
                  <AlertCircle size={14} /> {errorMsg || "Failed to send"}
                </span>
              )}
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 px-7 py-4 bg-primary text-primary-foreground hover:bg-accent transition-all rounded-sm text-sm tracking-wide disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send Message"}
              <Send size={14} />
            </button>
          </div>
        </form>
      </section>
    </PageShell>
  );
}

function Field({ label, name, type = "text", required, maxLength }: { label: string; name: string; type?: string; required?: boolean; maxLength?: number }) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        maxLength={maxLength}
        className="mt-2 w-full bg-background/60 border border-border rounded-sm px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none transition-colors"
      />
    </div>
  );
}
