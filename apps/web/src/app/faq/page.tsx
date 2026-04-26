import type { Metadata } from "next";
import type { JSX } from "react";
import Link from "next/link";
import { Globe } from "lucide-react";
import { FaqAccordion } from "@/components/features/faq/faq-accordion";

export const metadata: Metadata = {
  title: "Wrivo · Häufige Fragen",
  description:
    "Antworten auf die häufigsten Fragen zu Wrivo — Markenstimmen, Tokens, Datenschutz und Pläne.",
};

const FOOTER_LINKS = ["Impressum", "Datenschutz", "AGB", "Kontakt", "Status"];

function WrivoLogo(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M3 5l3.5 14 3-8.5L13 19l3.5-14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="19.5" cy="5" r="1.4" fill="currentColor" />
    </svg>
  );
}

export default function FaqPage(): JSX.Element {
  return (
    <div className="min-h-screen bg-bg text-fg flex flex-col">
      <nav className="h-18 flex items-center gap-7 px-12 border-b border-border">
        <Link href="/" className="flex items-center gap-2 text-fg no-underline">
          <span className="text-accent">
            <WrivoLogo />
          </span>
          <span className="text-[15px] font-semibold tracking-[-0.3px]">Wrivo</span>
        </Link>
        <div className="flex-1" />
        <div className="flex items-center gap-1.5 text-[12px] text-fg-3">
          <Globe size={14} /> DE
        </div>
        <a href="/sign-in" className="text-[13px] text-fg-2 no-underline hover:text-fg transition-colors">
          Anmelden
        </a>
        <Link href="/sign-up" className="w-btn w-btn-primary" style={{ height: 30, fontSize: 12.5 }}>
          Kostenlos starten
        </Link>
      </nav>

      <main className="flex-1 px-12 py-18">
        <div className="max-w-2xl mx-auto mb-14 text-center">
          <div className="font-mono text-[11px] text-fg-3 uppercase tracking-[0.5px] mb-4">Support</div>
          <h1 className="text-[40px] font-semibold tracking-[-1px] m-0 mb-4">Häufige Fragen</h1>
          <p className="text-[16px] text-fg-2 leading-[1.6] m-0">
            Haben Sie keine Antwort gefunden?{" "}
            <a href="mailto:hallo@wrivo.de" className="text-accent no-underline hover:underline">
              Schreiben Sie uns
            </a>
            .
          </p>
        </div>
        <FaqAccordion />
      </main>

      <footer className="px-12 py-9 border-t border-border flex items-center gap-4.5">
        <div className="flex items-center gap-2">
          <span className="text-accent">
            <WrivoLogo />
          </span>
          <span className="text-[13px] font-medium text-fg">Wrivo</span>
          <span className="font-mono text-[11px] text-fg-4 ml-1.5">© 2026 · Made in Germany</span>
        </div>
        <div className="flex-1" />
        <div className="flex gap-5.5">
          {FOOTER_LINKS.map((link) => (
            <button
              key={link}
              type="button"
              className="text-[12px] text-fg-3 bg-transparent border-none cursor-pointer hover:text-fg transition-colors"
            >
              {link}
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
}
