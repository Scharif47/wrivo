import type { JSX } from "react";
import { DocumentsClient } from "@/components/features/dashboard/documents-client";
import type { DocCardData } from "@/components/features/dashboard/doc-card";

const SAMPLE_DOCS: DocCardData[] = [
  {
    title: "Herbstkampagne — Landing Copy",
    type: "Landing",
    excerpt: "Handgefertigte Tische aus süddeutscher Eiche. Jedes Stück ein Unikat, gefertigt in Rosenheim…",
    updated: "vor 12 min",
    words: 428,
    voice: "Möller & Reuss",
  },
  {
    title: "Instagram — Atelier behind-the-scenes",
    type: "Caption",
    excerpt: "Montagmorgen im Atelier. Der Geruch von frisch gehobeltem Holz, die Maschinen warm nach der Nacht…",
    updated: "vor 1 Std.",
    words: 92,
    voice: "Möller & Reuss",
  },
  {
    title: 'Produktankündigung — Serie „Ulm"',
    type: "Blog post",
    excerpt: "Nach zwei Jahren Entwicklungszeit stellen wir die Serie Ulm vor — eine Neuinterpretation des Bauhaus-Kanons…",
    updated: "vor 3 Std.",
    words: 1240,
    voice: "Möller & Reuss",
  },
  {
    title: "Newsletter — Frühjahr Kollektion",
    type: "Email",
    excerpt: "Liebe Freunde des Handwerks, der Frühling bringt neue Stücke in unser Atelier. In dieser Ausgabe…",
    updated: "gestern",
    words: 312,
    voice: "Möller & Reuss",
  },
  {
    title: "Google Ads — Esstisch München",
    type: "Ad copy",
    excerpt: "Maßgefertigte Esstische aus massivem Holz. In München innerhalb von 6 Wochen geliefert.",
    updated: "gestern",
    words: 64,
    voice: "Möller & Reuss",
  },
  {
    title: "Blog — Warum Eiche langsam altert",
    type: "Blog post",
    excerpt: "Eiche ist kein Material, das sich sofort erschließt. Ihre Patina entwickelt sich über Jahrzehnte…",
    updated: "vor 2 Tagen",
    words: 870,
    voice: "Möller & Reuss",
  },
  {
    title: "LinkedIn — Werkstatt sucht Tischler/in",
    type: "Caption",
    excerpt: "Wir suchen eine/n Tischlergeselle/in ab September 2026. Vier Tage Woche. Altbau in Rosenheim…",
    updated: "vor 2 Tagen",
    words: 148,
    voice: "Formal · HR",
  },
  {
    title: "Newsletter — Tag der offenen Werkstatt",
    type: "Newsletter",
    excerpt: "Am 14. Juni öffnen wir die Werkstatt für Kunden und Interessierte. Eine Tour durch unseren Prozess…",
    updated: "vor 4 Tagen",
    words: 268,
    voice: "Möller & Reuss",
  },
];

function germanDate(): string {
  return new Date().toLocaleDateString("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

export default function DocumentsPage(): JSX.Element {
  const dateLabel = germanDate();

  return (
    <DocumentsClient
      docs={SAMPLE_DOCS}
      greeting="Guten Morgen, Lena."
      dateLabel={dateLabel}
    />
  );
}
