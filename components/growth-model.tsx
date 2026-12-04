"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";

import { cn } from "@/lib/utils";

const TARGET = 5000;
const MONTHS = 24;
const MEDIA_SPEND = 50;

function solvePeak(churnRate: number) {
  let lo = 0;
  let hi = 20000;

  for (let i = 0; i < 70; i += 1) {
    const mid = (lo + hi) / 2;
    let stock = 0;

    for (let month = 1; month <= MONTHS; month += 1) {
      stock = stock * (1 - churnRate) + mid * (month / MONTHS);
    }

    if (stock < TARGET) lo = mid;
    else hi = mid;
  }

  return hi;
}

function formatNumber(value: number) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 10000) return `${Math.round(value / 1000)}k`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
  return `${Math.round(value)}`;
}

function formatMoney(value: number) {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `$${Math.round(value / 1000)}k`;
  return `$${Math.round(value)}`;
}

function Control({
  id,
  label,
  value,
  hint,
  children,
}: {
  id: string;
  label: string;
  value: string;
  hint: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[12.5px] text-bone-muted">
          {label}
        </label>
        <span className="font-mono text-[11px] text-acid">{value}</span>
      </div>
      {children}
      <p className="mt-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.06em] text-bone-muted/50">
        {hint}
      </p>
    </div>
  );
}

function Output({
  value,
  label,
  className,
}: {
  value: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("rounded-xl border border-white/[0.06] bg-black/20 p-3", className)}>
      <div className="text-2xl font-medium leading-none tracking-[-0.04em] text-acid">
        {value}
      </div>
      <div className="mt-2 font-mono text-[8px] uppercase leading-[1.4] tracking-[0.08em] text-bone-muted">
        {label}
      </div>
    </div>
  );
}

export function GrowthModel() {
  const [churn, setChurn] = useState(6);
  const [conversion, setConversion] = useState(15);
  const [visitorConversion, setVisitorConversion] = useState(25);

  const model = useMemo(() => {
    const churnRate = churn / 100;
    const paidRate = conversion / 100;
    const visitorRate = visitorConversion / 100;

    const peak = solvePeak(churnRate);
    let cumulative = 0;

    for (let month = 1; month <= MONTHS; month += 1) {
      cumulative += peak * (month / MONTHS);
    }

    const signups = peak / paidRate;
    const visitors = signups / visitorRate;
    const media = cumulative * MEDIA_SPEND;

    const shape =
      visitors > 60000
        ? "a content business with a real distribution engine"
        : visitors > 12000
          ? "a niche content and community business"
          : "a focused niche business";

    return { peak, cumulative, signups, visitors, media, shape };
  }, [churn, conversion, visitorConversion]);

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-card p-5 md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/[0.06] pb-4">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-bone-muted">
          Growth model / 24 months / 5,000 paying
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-bone-muted/60">
          Illustrative
        </span>
      </div>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-5">
          <Control
            id="docent-churn"
            label="Monthly churn"
            value={`${churn}%`}
            hint="Consumer wellness: 4–8% is a good early target"
          >
            <input
              id="docent-churn"
              type="range"
              min="3"
              max="12"
              step="1"
              value={churn}
              onChange={(event) => setChurn(Number(event.target.value))}
              className="mt-3 h-1 w-full cursor-pointer accent-acid"
            />
          </Control>

          <Control
            id="docent-conversion"
            label="Signup → paid"
            value={`${conversion}%`}
            hint="Paid-first 15–30% · freemium 3–8%"
          >
            <input
              id="docent-conversion"
              type="range"
              min="3"
              max="35"
              step="1"
              value={conversion}
              onChange={(event) => setConversion(Number(event.target.value))}
              className="mt-3 h-1 w-full cursor-pointer accent-acid"
            />
          </Control>

          <Control
            id="docent-visitors"
            label="Visitor → signup"
            value={`${visitorConversion}%`}
            hint="Warm community 20–40% · cold traffic 5–12%"
          >
            <input
              id="docent-visitors"
              type="range"
              min="8"
              max="45"
              step="1"
              value={visitorConversion}
              onChange={(event) => setVisitorConversion(Number(event.target.value))}
              className="mt-3 h-1 w-full cursor-pointer accent-acid"
            />
          </Control>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Output value={`~${Math.round(model.peak)}`} label="New paying / month at month 24" />
          <Output value={`~${formatNumber(model.cumulative)}`} label="Cumulative paid conversions" />
          <Output value={`~${formatNumber(model.signups)}`} label="Signups / month at peak" />
          <Output value={`~${formatNumber(model.visitors)}`} label="Visitors / month at peak" />
          <Output
            className="col-span-2"
            value={`~${formatMoney(model.media)}`}
            label="Media cost to buy it, at $50 per paying user"
          />
        </div>
      </div>

      <p className="mt-5 border-t border-white/[0.06] pt-4 text-[13px] leading-relaxed text-bone-muted">
        At <strong className="font-medium text-bone">{churn}% monthly churn</strong> and{" "}
        <strong className="font-medium text-bone">{conversion}% signup-to-paid</strong>, you need
        about <strong className="font-medium text-bone">{formatNumber(model.signups)} signups</strong>{" "}
        and <strong className="font-medium text-bone">{formatNumber(model.visitors)} visitors</strong>{" "}
        a month by month 24. That is {model.shape}, not an ad campaign.
      </p>

      <p className="mt-3 font-mono text-[8px] leading-relaxed tracking-[0.04em] text-bone-muted/60">
        Assumes a linear ramp in monthly paid adds from month 1 to month 24. Real growth is
        lumpier. The model exists to show which lever matters and what cannot be bought.
      </p>
    </div>
  );
}
