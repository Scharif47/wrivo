export const PROMPT =
  "Schreibe eine reflektierende Blog-Einleitung über unsere Entscheidung, ausschließlich alte Eichenbestände im Atelier zu verwenden. Persönlich, langsam, sinnlich.";

export const STORY =
  "Der Geruch ist das Erste, was auffällt. Eiche, frisch gehobelt, riecht nicht nach Holz im abstrakten Sinne — sie riecht nach Erde, nach Zeit, nach etwas, das länger gewartet hat, als wir zuhören können. In unserem Atelier in Rosenheim verarbeiten wir Eiche aus Beständen, die mindestens achtzig Jahre alt sind. Das ist keine Marketingentscheidung. Es ist eine Materialentscheidung: Junges Holz arbeitet weiter, lange nachdem ein Tisch fertig ist. Es zieht sich zusammen im Winter, dehnt sich im Sommer, und nach fünf Jahren sehen Sie jede Naht.";

import type { Step } from "@/types/live-demo";

export const STEPS: Step[] = [
  {
    id: "intro",
    title: "Willkommen",
    sub: "Eine 90-Sekunden-Tour durch Wrivo. Sie können jederzeit pausieren oder springen.",
  },
  {
    id: "voice",
    title: "Markenstimme wählen",
    sub: "Wrivo lernt aus 5 Beispielsätzen Ihren Rhythmus, Ihre Wortwahl und Ihren Ton.",
  },
  {
    id: "type",
    title: "Inhaltstyp",
    sub: "Blog, Caption, E-Mail oder Anzeige — die Form bestimmt Länge und Struktur.",
  },
  { id: "prompt", title: "Prompt schreiben", sub: "Beschreiben Sie, worüber Sie schreiben möchten. Ein Satz reicht." },
  {
    id: "tune",
    title: "Tonalität & Länge",
    sub: "Feinjustieren — Reflektiv, Medium. Wrivo merkt sich Ihre Voreinstellungen.",
  },
  { id: "stream", title: "Generieren", sub: "In Echtzeit. Streaming unter 300 ms. Sie können beim Tippen mitlesen." },
  {
    id: "done",
    title: "Fertig",
    sub: "Editieren, kopieren, in einen anderen Kanal umwandeln — oder direkt veröffentlichen.",
  },
];

export const TONES = ["Reflektiv", "Locker", "Bestimmt", "Direkt"] as const;
