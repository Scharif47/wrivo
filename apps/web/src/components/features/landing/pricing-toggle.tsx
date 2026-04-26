"use client";

import { type JSX, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

type BillingCycle = "monthly" | "yearly";

const PLANS = [
  {
    tier: "Free",
    monthlyPrice: 0,
    sub: "Zum Ausprobieren.",
    cta: "Kostenlos starten",
    ctaHref: "/sign-up?plan=free",
    features: ["5.000 Tokens / Monat", "1 Markenstimme", "Blog, Caption, Email", "DSGVO-konform"],
    highlight: false,
  },
  {
    tier: "Starter",
    monthlyPrice: 29,
    sub: "Für Einzelpersonen & Solo-Founder.",
    cta: "Starter wählen",
    ctaHref: "/sign-up?plan=starter",
    features: ["50.000 Tokens / Monat", "1 Markenstimme", "Alle Content-Typen", "E-Mail-Support"],
    highlight: false,
  },
  {
    tier: "Pro",
    monthlyPrice: 79,
    sub: "Für wachsende Teams.",
    cta: "14 Tage testen",
    ctaHref: "/sign-up?plan=pro",
    features: [
      "150.000 Tokens / Monat",
      "5 Markenstimmen",
      "Vorlagen-Bibliothek",
      "Kanal-Umwandlung",
      "API-Zugriff (Beta)",
      "Priorisierter Support",
    ],
    highlight: true,
  },
  {
    tier: "Team",
    monthlyPrice: 149,
    sub: "Für kleine Content-Teams.",
    cta: "Team wählen",
    ctaHref: "/sign-up?plan=team",
    features: [
      "500.000 Tokens / Monat",
      "Unbegrenzte Stimmen",
      "Team-Arbeitsplätze (5)",
      "Redaktionsabläufe",
      "SSO · SAML",
      "Persönlicher CSM",
    ],
    highlight: false,
  },
] as const;

function PriceCard({
  tier,
  price,
  sub,
  features,
  cta,
  ctaHref,
  highlight,
}: Readonly<{
  tier: string;
  price: string;
  sub: string;
  features: readonly string[];
  cta: string;
  ctaHref: string;
  highlight: boolean;
}>): JSX.Element {
  return (
    <div
      className={`p-5.5 rounded-[14px] relative flex flex-col gap-4.5 border ${
        highlight ? "border-accent bg-surface-2" : "border-border bg-surface-1"
      }`}
      style={{
        boxShadow: highlight ? "0 0 0 4px rgba(245,165,36,0.08)" : "none",
      }}
    >
      {highlight && (
        <div
          className="absolute -top-2.5 left-5.5 px-2 py-0.75 rounded font-mono text-[10px] font-bold uppercase tracking-[0.5px] text-[#1A1102]"
          style={{ background: "var(--accent)" }}
        >
          Beliebt
        </div>
      )}
      <div>
        <div className="text-[13.5px] font-medium text-fg">{tier}</div>
        <div className="text-[12px] text-fg-3 mt-0.5 leading-[1.4]">{sub}</div>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-[36px] font-medium tracking-[-1px] leading-none text-fg">{price}</span>
        <span className="text-[13px] text-fg-3">/ Monat</span>
      </div>
      <Link
        href={ctaHref}
        className={`no-underline text-center ${highlight ? "w-btn w-btn-primary" : "w-btn"}`}
        style={{ height: 36, width: "100%", fontSize: 13 }}
      >
        {cta}
      </Link>
      <div className="h-px bg-border" />
      <div className="flex flex-col gap-2">
        {features.map((f) => (
          <div key={f} className="flex gap-2 text-[12.5px] text-fg-2 leading-normal">
            <Check size={12} className="text-accent shrink-0 mt-1" />
            <span>{f}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PricingToggle(): JSX.Element {
  const [billing, setBilling] = useState<BillingCycle>("monthly");
  const discount = 0.8;

  return (
    <div>
      <div className="flex items-end mb-9">
        <div>
          <div className="font-mono text-[11px] text-accent uppercase tracking-[0.5px] mb-2">Preise</div>
          <h2 className="text-[40px] font-medium tracking-[-1px] leading-[1.1] m-0">
            Preise, die ein kleines Unternehmen rechtfertigen kann.
          </h2>
        </div>
        <div className="flex-1" />
        <div className="flex gap-0.5 p-0.75 rounded-lg border border-border bg-surface-1">
          <button
            onClick={() => setBilling("monthly")}
            className={`h-7 px-3 rounded-[5px] border-none text-[12px] cursor-pointer font-medium transition-[background,color] duration-150 ${
              billing === "monthly" ? "bg-surface-3 text-fg" : "bg-transparent text-fg-2"
            }`}
            style={{
              boxShadow: billing === "monthly" ? "inset 0 0 0 1px var(--border-strong)" : "none",
            }}
          >
            Monatlich
          </button>
          <button
            onClick={() => setBilling("yearly")}
            className={`h-7 px-3 rounded-[5px] border-none text-[12px] cursor-pointer transition-[background,color] duration-150 ${
              billing === "yearly" ? "bg-surface-3 text-fg font-medium" : "bg-transparent text-fg-2"
            }`}
            style={{
              boxShadow: billing === "yearly" ? "inset 0 0 0 1px var(--border-strong)" : "none",
            }}
          >
            Jährlich <span className="text-accent">−20%</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {PLANS.map((plan) => {
          let displayPrice: string;
          if (plan.monthlyPrice === 0) {
            displayPrice = "€0";
          } else if (billing === "yearly") {
            displayPrice = `€${Math.round(plan.monthlyPrice * discount)}`;
          } else {
            displayPrice = `€${plan.monthlyPrice}`;
          }
          return (
            <PriceCard
              key={plan.tier}
              tier={plan.tier}
              price={displayPrice}
              sub={plan.sub}
              features={plan.features}
              cta={plan.cta}
              ctaHref={plan.ctaHref}
              highlight={plan.highlight}
            />
          );
        })}
      </div>

      <div className="mt-5 p-[14px_18px] rounded-[10px] border border-border bg-surface-1 flex items-center gap-3.5 text-[13px] text-fg-2">
        <Check size={14} className="text-accent shrink-0" />
        Alle Pläne enthalten: Server in Frankfurt · DSGVO · keine Schulungsdaten · Rechnung auf Unternehmen · Kündigung
        jederzeit.
      </div>
    </div>
  );
}
