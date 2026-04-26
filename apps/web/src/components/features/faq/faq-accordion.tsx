"use client";

import { type JSX, useState } from "react";
import { ChevronDown } from "lucide-react";

type FaqItem = { question: string; answer: string };
type FaqGroup = { title: string; items: FaqItem[] };

const FAQ_GROUPS: FaqGroup[] = [
  {
    title: "Produkt",
    items: [
      {
        question: "Was ist eine Markenstimme?",
        answer:
          "Eine Markenstimme ist das schriftliche Profil Ihres Unternehmens — Rhythmus, Wortwahl, Tonalität. Wrivo lernt diese Merkmale aus fünf bis zehn Beispielsätzen und wendet das Muster auf jeden generierten Text an. So klingt jeder Output wie Sie, nicht wie eine generische KI.",
      },
      {
        question: "Wie lernt Wrivo meinen Schreibstil?",
        answer:
          "Sie geben fünf bis zehn Texte ein, die typisch für Ihre Kommunikation sind. Wrivo analysiert Satzlänge, Interpunktionsgewohnheiten, bevorzugte Vokabeln sowie Duzen/Siezen-Muster. Das ergibt ein internes Stilprofil, das bei jeder Generierung als Kontext mitgegeben wird.",
      },
      {
        question: "Welche Inhaltstypen unterstützt Wrivo?",
        answer:
          "Wrivo unterstützt Blogbeiträge, Captions (Instagram, LinkedIn), E-Mails, Anzeigentexte, Landingpages und Newsletter. Weitere Formate wie Pressemitteilungen und Produktbeschreibungen sind in Entwicklung.",
      },
    ],
  },
  {
    title: "Preise & Pläne",
    items: [
      {
        question: "Was sind Tokens und wie viele benötige ich?",
        answer:
          "Tokens sind die Recheneinheit für KI-generierte Texte. Ein Token entspricht etwa ¾ eines deutschen Wortes. Ein mittelanger Blogbeitrag (600 Wörter) verbraucht ca. 800–1.200 Tokens. Für 3–4 Texte pro Woche empfehlen wir den Starter-Plan mit 50.000 Tokens/Monat.",
      },
      {
        question: "Was passiert, wenn mein Kontingent aufgebraucht ist?",
        answer:
          "Sie erhalten eine Benachrichtigung bei 80 % Auslastung. Ist das Kontingent erschöpft, können Sie jederzeit ein Upgrade durchführen oder das nächste Monatskontingent abwarten. Bereits erstellte Dokumente bleiben vollständig erhalten.",
      },
      {
        question: "Kann ich meinen Plan jederzeit wechseln oder kündigen?",
        answer:
          "Ja. Upgrades sind sofort wirksam und werden anteilig berechnet. Downgrades und Kündigungen gelten zum Ende des aktuellen Abrechnungszeitraums. Es gibt keine Mindestlaufzeit und keine Kündigungsgebühr.",
      },
    ],
  },
  {
    title: "Datenschutz & Sicherheit",
    items: [
      {
        question: "Werden meine Texte zum Training von KI-Modellen verwendet?",
        answer:
          "Nein. Ihre Inhalte, Markenstimmen und Prompts werden nicht für das Training externer KI-Modelle verwendet. Wrivo ist nach Art. 28 DSGVO vertraglich an Auftragsverarbeitung gebunden.",
      },
      {
        question: "Wo werden meine Daten gespeichert?",
        answer:
          "Alle Daten werden ausschließlich auf Servern innerhalb der EU gespeichert. Wrivo nutzt ISO-27001-zertifizierte Rechenzentren in Deutschland. Ein Auftragsverarbeitungsvertrag (AVV) ist für Business- und Teams-Pläne verfügbar.",
      },
    ],
  },
];

export function FaqAccordion(): JSX.Element {
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <div className="max-w-2xl mx-auto">
      {FAQ_GROUPS.map((group, gi) => (
        <section key={group.title} className="mb-12">
          <h2 className="text-[11px] font-mono uppercase tracking-[0.5px] text-fg-3 mb-5">{group.title}</h2>
          <div className="border border-border rounded-xl overflow-hidden">
            {group.items.map((item, ii) => {
              const key = `${gi}-${ii}`;
              const open = openKey === key;
              const isLast = ii === group.items.length - 1;
              return (
                <div key={key} className={isLast ? "" : "border-b border-border"}>
                  <button
                    type="button"
                    onClick={() => setOpenKey(open ? null : key)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left bg-surface-1 hover:bg-surface-2 transition-colors duration-150 cursor-pointer"
                  >
                    <span className="text-[14px] font-medium text-fg pr-6">{item.question}</span>
                    <ChevronDown
                      size={15}
                      className={`text-fg-3 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    className="overflow-hidden transition-all duration-200"
                    style={{ maxHeight: open ? 400 : 0 }}
                  >
                    <p className="px-5 pb-5 pt-1 text-[13.5px] text-fg-2 leading-[1.65] m-0">{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
