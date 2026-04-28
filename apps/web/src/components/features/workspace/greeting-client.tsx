"use client";

import { useState, useEffect, type JSX } from "react";

type Props = Readonly<{ name: string | null | undefined; documentCount: number }>;

function buildGreeting(name: string | null | undefined): string {
  const firstName = name?.split(" ")[0] ?? "da";
  const hour = new Date().getHours();
  const roll = Math.random();

  if (roll < 0.15) return `Willkommen zurück, ${firstName}!`;
  if (roll < 0.28) return `Schön dich wiederzusehen, ${firstName}!`;

  if (hour < 12) return `Guten Morgen, ${firstName}!`;
  if (hour < 18) return `Guten Tag, ${firstName}!`;
  return `Guten Abend, ${firstName}!`;
}

function currentGermanDate(): string {
  return new Date().toLocaleDateString("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

export function GreetingHeadline({ name, documentCount }: Props): JSX.Element {
  const [greeting, setGreeting] = useState<string | null>(null);
  const [dateStr, setDateStr] = useState<string | null>(null);

  useEffect(() => {
    setGreeting(buildGreeting(name));
    setDateStr(currentGermanDate());
  }, [name]);

  if (!greeting) {
    return <div className="h-18 mb-8" />;
  }

  const docNote =
    documentCount === 0
      ? "Noch keine Dokumente — leg heute los."
      : documentCount === 1
        ? "1 Dokument im Arbeitsbereich"
        : `${documentCount} Dokumente im Arbeitsbereich`;

  return (
    <div className="mb-8 w-in">
      <h1 className="text-[28px] font-semibold tracking-[-0.6px] text-fg mb-1">{greeting}</h1>
      <p className="text-[13.5px] text-fg-3 m-0">
        {dateStr}
        {" · "}
        <span className="text-fg-2">{docNote}</span>
      </p>
    </div>
  );
}
