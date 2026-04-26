import type { JSX } from "react";
import type { ContentType } from "@/types/content";
export type { ContentType } from "@/types/content";

const colorMap: Record<ContentType, { text: string; bg: string; border: string }> = {
  Blogbeitrag:   { text: "rgb(180 200 240)",   bg: "rgba(180, 200, 240, 0.09)", border: "rgba(180, 200, 240, 0.18)" },
  Caption:       { text: "rgb(240 180 210)",   bg: "rgba(240, 180, 210, 0.09)", border: "rgba(240, 180, 210, 0.18)" },
  "E-Mail":      { text: "rgb(190 230 200)",   bg: "rgba(190, 230, 200, 0.09)", border: "rgba(190, 230, 200, 0.18)" },
  Anzeigentext:  { text: "rgb(245 195 120)",   bg: "rgba(245, 195, 120, 0.10)", border: "rgba(245, 195, 120, 0.20)" },
  Newsletter:    { text: "rgb(200 180 240)",   bg: "rgba(200, 180, 240, 0.09)", border: "rgba(200, 180, 240, 0.18)" },
  Landingpage:   { text: "rgb(190 220 240)",   bg: "rgba(190, 220, 240, 0.09)", border: "rgba(190, 220, 240, 0.18)" },
};

type Props = Readonly<{ type: string }>;

export function ContentBadge({ type }: Props): JSX.Element {
  const colors = colorMap[type as ContentType] ?? colorMap["Blogbeitrag"];
  return (
    <span
      className="inline-flex items-center h-5 px-1.75 rounded font-mono text-[10.5px] font-medium uppercase tracking-[0.2px]"
      style={{ color: colors.text, background: colors.bg, border: `1px solid ${colors.border}` }}
    >
      {type}
    </span>
  );
}
