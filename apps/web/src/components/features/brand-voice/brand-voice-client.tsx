"use client";

import { useState } from "react";
import type { JSX, ReactNode } from "react";
import { ChevronRight, ChevronDown, Sparkles } from "lucide-react";
import { ToneCardGrid } from "./tone-card-grid";
import { FormalitySlider } from "./formality-slider";
import { ExampleSentences } from "./example-sentences";

const INITIAL_SAMPLES = [
  "Wir arbeiten mit Eichenholz, das älter ist als unsere Großeltern. Das hört sich romantisch an, ist aber eine handwerkliche Notwendigkeit.",
  "Jeder Tisch braucht sechs bis acht Wochen. Warum so lange? Weil Eile im Holz immer sichtbar wird — spätestens nach fünf Jahren.",
  "Wir bauen keine Möbel im Dutzend. Wir bauen Einzelstücke für Menschen, die zwanzig Jahre nicht wieder kaufen müssen.",
  "Keine Furniere, keine Spanplatte, kein Lack, der sich später abzieht. Nur Massivholz, Leinöl und Zeit.",
];

function FormSection({
  title,
  subtitle,
  children,
}: Readonly<{
  title: string;
  subtitle?: string;
  children: ReactNode;
}>): JSX.Element {
  return (
    <div className="mt-9 pt-6 border-t border-border">
      <div className="mb-4">
        <h2 className="text-[15px] font-medium m-0 tracking-[-0.1px]">{title}</h2>
        {subtitle && <div className="text-[13px] text-fg-3 mt-0.75">{subtitle}</div>}
      </div>
      {children}
    </div>
  );
}

function InputField({
  label,
  value,
  trailing,
}: Readonly<{
  label: string;
  value: string;
  trailing?: ReactNode;
}>): JSX.Element {
  return (
    <div>
      <div className="font-mono text-[10.5px] text-fg-3 uppercase tracking-[0.4px] mb-1.5">
        {label}
      </div>
      <div className="flex items-center gap-2 h-8.5 px-3 rounded-lg border border-border bg-surface-1">
        <div className="flex-1 text-[13.5px] text-fg">{value}</div>
        {trailing}
      </div>
    </div>
  );
}

function TextAreaField({
  label,
  value,
  rows = 3,
}: Readonly<{
  label: string;
  value: string;
  rows?: number;
}>): JSX.Element {
  return (
    <div className="mb-3">
      <div className="font-mono text-[10.5px] text-fg-3 uppercase tracking-[0.4px] mb-1.5">
        {label}
      </div>
      <div
        className="px-3 py-2.5 rounded-lg border border-border bg-surface-1 text-[13.5px] leading-[1.55] text-fg"
        style={{ minHeight: rows * 22 + 20 }}
      >
        {value}
      </div>
    </div>
  );
}

function DiffRow({ label, val }: Readonly<{ label: string; val: string }>): JSX.Element {
  return (
    <div className="flex items-baseline gap-2.5 text-[12px]">
      <span className="font-mono text-fg-3 w-19.5 shrink-0">{label}</span>
      <span className="text-fg-2 leading-normal">{val}</span>
    </div>
  );
}

export function BrandVoiceClient(): JSX.Element {
  const [selectedTones, setSelectedTones] = useState(["reflective"]);
  const [formality, setFormality] = useState(60);
  const [samples, setSamples] = useState(INITIAL_SAMPLES);

  return (
    <>
      <header className="h-13 shrink-0 flex items-center gap-3 px-6 border-b border-border">
        <div className="flex items-center gap-1.5 text-[12.5px] text-fg-3">
          <span>Brand voice</span>
          <ChevronRight size={10} className="text-fg-4" />
          <span className="text-fg">Möller & Reuss</span>
        </div>
        <div className="flex-1" />
        <div className="font-mono text-[11px] text-fg-3">Last trained · 14:21</div>
        <button className="w-btn">Discard</button>
        <button className="w-btn w-btn-primary">Retrain voice</button>
      </header>

      <div className="flex-1 overflow-auto">
        <div className="grid min-h-full" style={{ gridTemplateColumns: "minmax(0,1fr) 420px" }}>
          <div className="px-10 pt-9 pb-20 max-w-180">
            <div className="font-mono text-[11px] text-fg-3 uppercase tracking-[0.4px] mb-1.5">
              Brand voice · 1 of 3
            </div>
            <h1 className="text-[26px] font-semibold tracking-[-0.5px] m-0">
              Teach Wrivo how you sound.
            </h1>
            <p className="text-[14px] text-fg-2 mt-1.5 max-w-130">
              Wrivo uses these settings as the base for every generation in this workspace. You can override them per document.
            </p>

            <FormSection title="Company" subtitle="Who are you and what do you make.">
              <div className="grid grid-cols-2 gap-3 mb-3">
                <InputField label="Company name" value="Möller & Reuss" />
                <InputField label="Website" value="moeller-reuss.de" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <InputField label="Industry" value="Möbelmanufaktur · Handwerk" />
                <InputField
                  label="Default language"
                  value="Deutsch (de-DE)"
                  trailing={<ChevronDown size={10} className="text-fg-3" />}
                />
              </div>
            </FormSection>

            <FormSection title="Tone" subtitle="Pick up to two. Wrivo will blend them.">
              <ToneCardGrid selected={selectedTones} onChange={setSelectedTones} />
              <FormalitySlider value={formality} onChange={setFormality} />
            </FormSection>

            <FormSection title="Industry & audience" subtitle="Who you write for.">
              <TextAreaField
                label="Target audience"
                value="Privatpersonen in München, Stuttgart und dem süddeutschen Raum, 35–65 Jahre. Haus- oder Wohnungseigentümer. Design-affin, aber nicht trendgetrieben — Kunden, die Langlebigkeit über Neuheit stellen. Viele zweite Käufer (Empfehlung)."
                rows={3}
              />
              <TextAreaField
                label="What to avoid"
                value='Keine Superlative ("der beste", "einzigartig"). Keine Marketing-Phrasen ("Premium-Qualität"). Keine Emojis. Kein amerikanischer Optimismus.'
                rows={2}
              />
            </FormSection>

            <FormSection
              title="Example sentences"
              subtitle="Paste 3–5 sentences that sound unmistakably like you. Wrivo learns rhythm, vocabulary, and cadence from these."
            >
              <ExampleSentences samples={samples} onChange={setSamples} />
            </FormSection>
          </div>

          <aside className="border-l border-border bg-surface-1 px-7 py-9 pb-14 sticky top-0 self-start h-screen overflow-auto">
            <div className="flex items-center gap-2 mb-3.5">
              <div className="font-mono text-[10.5px] text-fg-3 uppercase tracking-[0.5px]">
                Live preview
              </div>
              <div className="flex-1" />
              <div className="flex items-center gap-1.25 text-[11px] text-fg-3">
                <div className="w-1.25 h-1.25 rounded-full bg-success" />
                in sync
              </div>
            </div>

            <div className="mb-4.5">
              <div className="text-[15px] font-medium tracking-[-0.2px]">How a caption would look</div>
              <div className="text-[12px] text-fg-3 mt-0.5">
                {'Prompt: „Instagram-Caption zum neuen Esstisch Serie Ulm"'}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-bg overflow-hidden mb-4">
              <div className="flex items-center gap-2 p-[10px_12px] border-b border-border">
                <div
                  className="w-6.5 h-6.5 rounded-full grid place-items-center font-bold text-[10px] text-[#1A1102]"
                  style={{ background: "linear-gradient(135deg, #F5A524, #D97706)" }}
                >
                  MR
                </div>
                <span className="text-[12.5px] font-medium">moeller_reuss</span>
                <span className="font-mono text-[10.5px] text-fg-4 ml-0.5">· Rosenheim</span>
              </div>
              <div className="w-stripes h-50 grid place-items-center">
                <span className="font-mono text-[11px] text-fg-3">[ product photo · Ulm table ]</span>
              </div>
              <div className="p-[14px_14px_16px] text-[13.5px] leading-[1.6] text-fg">
                Serie Ulm. Sechs Wochen Arbeit, achtzig Jahre Wartezeit — so lange stand die Eiche,
                aus der dieser Tisch entstanden ist. Wir bauen keine Möbel im Dutzend. Wir bauen
                Einzelstücke für Menschen, die zwanzig Jahre nicht wieder kaufen müssen.
                <div className="h-2" />
                <span className="text-fg-3">#rosenheim #massivholz #handwerk #moellerundreuss</span>
              </div>
            </div>

            <div className="p-[12px_14px] rounded-[10px] border border-border bg-surface-2 mb-3.5">
              <div className="font-mono text-[10.5px] text-fg-3 uppercase tracking-[0.4px] mb-2">
                What changed
              </div>
              <div className="flex flex-col gap-1.5">
                <DiffRow label="Rhythm" val="Shorter sentences after commas." />
                <DiffRow label="Vocabulary" val={'„Einzelstücke" learned from sample 03.'} />
                <DiffRow label="Avoided" val={'„Premium-Qualität" · „der beste".'} />
              </div>
            </div>

            <button className="flex items-center justify-center gap-1.5 w-full h-8 rounded-lg border border-border bg-transparent text-fg-2 text-[12.5px] cursor-pointer hover:bg-surface-2 hover:text-fg transition-colors duration-150">
              <Sparkles size={13} className="text-accent" /> Regenerate preview
            </button>
          </aside>
        </div>
      </div>
    </>
  );
}
