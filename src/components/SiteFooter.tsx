import { Link } from "@tanstack/react-router";
import { SITE, WHATSAPP_URL } from "@/lib/site-data";
import { Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { FaTiktok, FaXTwitter } from "react-icons/fa6";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/40 mt-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <h3 className="font-serif text-3xl text-foreground">
            Dr. <span className="gold-shimmer">Moonlight</span>
          </h3>
          <p className="mt-3 text-sm text-muted-foreground max-w-sm leading-relaxed">
            {SITE.tagline} Building brands, artists and digital experiences that move people.
          </p>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Navigate</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <li><Link to="/portfolio" className="hover:text-primary">Portfolio</Link></li>
            <li><Link to="/projects" className="hover:text-primary">Projects</Link></li>
            <li><Link to="/gallery" className="hover:text-primary">Gallery</Link></li>
            <li><Link to="/shop" className="hover:text-primary">Shop</Link></li>
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Connect</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href={`mailto:${SITE.email}`} className="hover:text-primary inline-flex items-center gap-2"><Mail size={14}/> {SITE.email}</a></li>
            <li><a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="hover:text-primary inline-flex items-center gap-2"><Phone size={14}/> WhatsApp</a></li>
            <li><a href={SITE.socials.instagram} target="_blank" rel="noreferrer" className="hover:text-primary inline-flex items-center gap-2"><Instagram size={14}/> @bhigmoonlight</a></li>
            <li><a href={SITE.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary inline-flex items-center gap-2"><Linkedin size={14}/> LinkedIn</a></li>
            <li><a href={SITE.socials.tiktok} target="_blank" rel="noreferrer" className="hover:text-primary inline-flex items-center gap-2" aria-label="TikTok"><FaTiktok size={14}/> @bhigmoonlight</a></li>
            <li><a href={SITE.socials.x} target="_blank" rel="noreferrer" className="hover:text-primary inline-flex items-center gap-2" aria-label="X"><FaXTwitter size={14}/> @bhigmoonlight</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/40 py-6 text-center text-xs text-muted-foreground tracking-widest uppercase">
        © {new Date().getFullYear()} Dr. Moonlight · {SITE.fullName}
      </div>
    </footer>
  );
}
