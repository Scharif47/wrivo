import type { JSX } from "react";
import { ArrowRight, Globe, Sparkles, ChevronDown } from "lucide-react";
import Link from "next/link";
import { PricingToggle } from "@/components/features/landing/pricing-toggle";

const NAV_LINKS = ["Produkt", "Vorlagen", "Kunden", "Dokumentation"];
const FOOTER_LINKS = ["Impressum", "Datenschutz", "AGB", "Kontakt", "Status"];
const SOCIAL_PROOF = ["MÖLLER & REUSS", "ALPENBAU", "SCHWARZKIEFER", "HANS & GRETE", "NORDLICHT GMBH", "BÜROLAND"];

const FEATURE_CARDS = [
  {
    num: "01",
    title: "Markenstimme in Minuten",
    body: "Fünf Beispielsätze reichen. Wrivo erkennt Rhythmus, Wortwahl, Duzen/Siezen — und wendet das auf jede Ausgabe an.",
    demo: (
      <div className="font-mono text-[11px] text-fg-3 leading-[1.6]">
        <div>
          <span className="text-accent">+</span>
          {' „Einzelstücke" · gelernt'}
        </div>
        <div>
          <span className="text-accent">+</span>{" "}Nebensatz-Rhythmus
        </div>
        <div>
          <span className="text-danger">−</span>
          {' „Premium-Qualität" · vermieden'}
        </div>
      </div>
    ),
  },
  {
    num: "02",
    title: "Vom Entwurf zum Kanal",
    body: "Ein Blog-Artikel wird automatisch zur LinkedIn-Version, zur Caption, zum Newsletter-Teaser — jede in passender Länge und Form.",
    demo: (
      <div className="flex flex-col gap-1.5">
        {["Blog post · 880 w", "LinkedIn · 140 w", "Caption · 40 w", "Newsletter · 220 w"].map((l) => (
          <div key={l} className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[11px] text-fg-2">{l}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    num: "03",
    title: "Schnell. Und zwar wirklich.",
    body: "Streaming unter 300 ms. Keine Spinner, kein Warten. Schreiben fühlt sich an wie Tippen — nur mit jemandem, der die Hälfte für Sie erledigt.",
    demo: (
      <div className="font-serif text-[14px] leading-normal text-fg">
        Wir bauen keine Möbel im Dutzend. Wir bauen Einzelstücke für Menschen, die<span className="w-cursor" style={{ height: "1em", verticalAlign: "middle" }} />
      </div>
    ),
  },
] as const;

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

export default function LandingPage(): JSX.Element {
  return (
    <div className="min-h-screen bg-bg relative overflow-hidden">
      <div
        className="absolute pointer-events-none"
        style={{
          top: -200,
          left: "50%",
          transform: "translateX(-50%)",
          width: 900,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(245,165,36,0.10), transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "120px 100%",
          maskImage: "linear-gradient(to bottom, black, transparent 70%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 70%)",
        }}
      />

      <nav className="relative z-10 h-18 flex items-center gap-7 px-12 border-b border-border">
        <div className="flex items-center gap-2 text-fg">
          <span className="text-accent">
            <WrivoLogo />
          </span>
          <span className="text-[15px] font-semibold tracking-[-0.3px]">Wrivo</span>
        </div>
        <div className="flex gap-5.5 ml-4">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              type="button"
              className="text-[13px] text-fg-2 bg-transparent border-none cursor-pointer hover:text-fg transition-colors duration-150"
            >
              {link}
            </button>
          ))}
          <Link
            href="/pricing"
            className="text-[13px] text-fg-2 no-underline hover:text-fg transition-colors duration-150"
          >
            Preise
          </Link>
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-1.5 text-[12px] text-fg-3">
          <Globe size={14} />{" "}DE
        </div>
        <a href="/sign-in" className="text-[13px] text-fg-2 no-underline hover:text-fg transition-colors">
          Anmelden
        </a>
        <Link href="/pricing" className="w-btn w-btn-primary" style={{ height: 30, fontSize: 12.5 }}>
          Kostenlos starten
        </Link>
      </nav>

      <section className="relative z-10 px-12 pt-24 pb-18 text-center">
        <div
          className="inline-flex items-center gap-2 px-3 py-1.25 rounded-full border border-border bg-surface-1 text-[12px] text-fg-2 mb-7"
          style={{ paddingLeft: 8 }}
        >
          <span
            className="px-1.5 py-px rounded font-semibold text-[10.5px] tracking-[0.3px] text-accent"
            style={{ background: "var(--accent-dim)" }}
          >
            NEU
          </span>
          Markenstimme 2.0 · aus 5 Sätzen lernen
          <ArrowRight size={14} className="text-fg-3" />
        </div>

        <h1
          className="text-fg mx-auto m-0"
          style={{
            fontSize: 76,
            fontWeight: 500,
            letterSpacing: "-2.2px",
            lineHeight: 1.02,
            maxWidth: 900,
            fontFeatureSettings: '"ss01", "cv11"',
          }}
        >
          Die Stimme Ihrer Marke,
          <br />
          <span className="font-serif italic" style={{ fontWeight: 400, letterSpacing: "-2px" }}>
            im Maßstab.
          </span>
        </h1>

        <p className="text-[18px] leading-[1.55] text-fg-2 mx-auto mt-5.5 mb-0" style={{ maxWidth: 580 }}>
          Wrivo schreibt Blog-Artikel, Captions, E-Mails und Anzeigen, die wirklich nach Ihrem Unternehmen klingen.
          Trainiert auf fünf Sätzen. Einsatzbereit in drei Minuten.
        </p>

        <div className="flex justify-center gap-2.5 mt-8">
          <Link href="/pricing" className="w-btn w-btn-primary" style={{ height: 40, padding: "0 18px", fontSize: 14 }}>
            14 Tage kostenlos testen
            <ArrowRight size={14} />
          </Link>
          <Link href="/live-demo" className="w-btn" style={{ height: 40, padding: "0 18px", fontSize: 14 }}>
            Live-Demo ansehen
          </Link>
        </div>

        <div className="font-mono text-[11.5px] text-fg-4 mt-3.5">
          Keine Kreditkarte nötig · DSGVO-konform · Server in Frankfurt
        </div>

        <div
          className="relative mt-16 mx-auto rounded-2xl border border-border-strong bg-surface-1 overflow-hidden"
          style={{
            maxWidth: 1040,
            boxShadow: "0 30px 80px rgba(0,0,0,0.5), inset 0 2px 0 rgba(255,255,255,0.02)",
          }}
        >
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-border">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
            </div>
            <div className="flex-1 text-center">
              <span className="font-mono text-[11px] text-fg-3">app.wrivo.de / documents / eiche-altert-langsam</span>
            </div>
            <div className="w-8" />
          </div>

          <div className="grid" style={{ gridTemplateColumns: "60% 40%", minHeight: 420 }}>
            <div className="p-9 border-r border-border text-left">
              <div className="font-mono text-[10.5px] text-fg-3 uppercase tracking-[0.4px] mb-2.5">
                BLOGBEITRAG · MÖLLER & REUSS
              </div>
              <div
                className="font-serif text-fg mb-4"
                style={{ fontSize: 30, fontWeight: 400, letterSpacing: "-0.5px", lineHeight: 1.15 }}
              >
                Warum Eiche langsam altert
              </div>
              <div className="font-serif text-fg" style={{ fontSize: 15.5, lineHeight: 1.75 }}>
                Der Geruch ist das Erste, was auffällt. Eiche, frisch gehobelt, riecht nicht nach Holz im abstrakten
                Sinne — sie riecht nach Erde, nach Zeit, nach etwas, das länger gewartet hat, als wir zuhören können.<span className="w-cursor" style={{ height: "1em", verticalAlign: "middle" }} />
              </div>
            </div>
            <div className="p-6 bg-surface-1">
              <div className="flex items-center gap-2 mb-4.5">
                <Sparkles size={14} className="text-accent" />
                <span className="text-[12.5px] font-medium">Generieren</span>
              </div>
              {[
                "Inhaltstyp · Blogbeitrag",
                "Ton · Reflektiv",
                "Länge · Mittel · ~560 W.",
                "Stimme · Möller & Reuss",
              ].map((row) => (
                <div
                  key={row}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-border bg-surface-2 text-[12.5px] text-fg-2 mb-2"
                >
                  <span className="flex-1">{row}</span>
                  <ChevronDown size={10} className="text-fg-3" />
                </div>
              ))}
              <button className="w-btn w-btn-primary w-full mt-2">
                <Sparkles size={13} />{" "}Generieren
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-4.5">
          <div className="font-mono text-[11px] text-fg-4 uppercase tracking-[0.5px]">
            Schon gewählt von 1.400+ kleinen & mittleren Unternehmen
          </div>
          <div className="flex gap-12 items-center opacity-55">
            {SOCIAL_PROOF.map((name) => (
              <span key={name} className="font-mono text-[12px] font-medium text-fg-2 tracking-[0.3px]">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-12 py-18 border-t border-border">
        <div className="max-w-260 mx-auto">
          <div className="mb-11">
            <div className="font-mono text-[11px] text-accent uppercase tracking-[0.5px] mb-2">
              Was Wrivo anders macht
            </div>
            <h2 className="text-[40px] font-medium tracking-[-1px] leading-[1.1] m-0 max-w-160">
              Ein Werkzeug, das Ihre Stimme lernt — nicht nur eine Vorlage ausfüllt.
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-3.5">
            {FEATURE_CARDS.map(({ num, title, body, demo }) => (
              <div
                key={num}
                className="p-5.5 rounded-xl border border-border bg-surface-1 flex flex-col gap-3.5 min-h-70"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[10.5px] text-fg-4 tracking-[0.5px]">{num}</span>
                  <div className="h-px flex-1 bg-border" />
                </div>
                <div className="text-[16px] font-medium tracking-[-0.2px] leading-[1.3]">{title}</div>
                <div className="text-[13px] text-fg-3 leading-[1.55]">{body}</div>
                <div className="flex-1" />
                <div className="p-3 rounded-lg border border-border bg-bg">{demo}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="relative z-10 px-12 py-18 border-t border-border">
        <div className="max-w-280 mx-auto">
          <PricingToggle />
        </div>
      </section>

      <section className="relative z-10 px-12 py-20 border-t border-border text-center">
        <h2
          className="text-fg mx-auto m-0 mb-7"
          style={{ fontSize: 44, fontWeight: 500, letterSpacing: "-1.2px", lineHeight: 1.08, maxWidth: 720 }}
        >
          In drei Minuten klingt Wrivo wie{" "}
          <span className="font-serif italic" style={{ fontWeight: 400 }}>
            Sie.
          </span>
        </h2>
        <div className="flex justify-center gap-2.5">
          <Link href="/pricing" className="w-btn w-btn-primary" style={{ height: 40, padding: "0 18px", fontSize: 14 }}>
            Kostenlos starten <ArrowRight size={14} />
          </Link>
          <Link href="/faq" className="w-btn" style={{ height: 40, padding: "0 18px", fontSize: 14 }}>
            Häufige Fragen
          </Link>
        </div>
      </section>

      <footer className="relative z-10 px-12 py-9 border-t border-border flex items-center gap-4.5">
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
