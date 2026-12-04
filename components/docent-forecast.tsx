"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useMemo, useState } from "react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { cn } from "@/lib/utils";

const MONTHS = 24;
const TARGET = 5000;
const GROSS_MARGIN = 0.8;

type Scenario = {
  id: string;
  label: string;
  price: number;
  churn: number;
  conversion: number;
  visitorConversion: number;
  mediaSpend: number;
  paidShare: number;
  monthlyBurn: number;
  startingCash: number;
};

const SCENARIOS: Scenario[] = [
  {
    id: "base",
    label: "Base case",
    price: 29,
    churn: 6,
    conversion: 15,
    visitorConversion: 25,
    mediaSpend: 50,
    paidShare: 0,
    monthlyBurn: 40000,
    startingCash: 500000,
  },
  {
    id: "paid",
    label: "Paid-first",
    price: 49,
    churn: 6,
    conversion: 20,
    visitorConversion: 25,
    mediaSpend: 60,
    paidShare: 30,
    monthlyBurn: 60000,
    startingCash: 500000,
  },
  {
    id: "freemium",
    label: "Freemium",
    price: 29,
    churn: 8,
    conversion: 6,
    visitorConversion: 30,
    mediaSpend: 20,
    paidShare: 10,
    monthlyBurn: 50000,
    startingCash: 500000,
  },
  {
    id: "community",
    label: "Community-led",
    price: 29,
    churn: 5,
    conversion: 15,
    visitorConversion: 35,
    mediaSpend: 0,
    paidShare: 0,
    monthlyBurn: 40000,
    startingCash: 500000,
  },
];

function solvePeak(churnRate: number, target: number, months: number) {
  let lo = 0;
  let hi = 20000;

  for (let index = 0; index < 70; index += 1) {
    const mid = (lo + hi) / 2;
    let stock = 0;

    for (let month = 1; month <= months; month += 1) {
      stock = stock * (1 - churnRate) + mid * (month / months);
    }

    if (stock < target) lo = mid;
    else hi = mid;
  }

  return hi;
}

function formatNumber(value: number) {
  if (!Number.isFinite(value)) return "—";
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 10000) return `${Math.round(value / 1000)}k`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
  return `${Math.round(value)}`;
}

function formatMoney(value: number) {
  if (!Number.isFinite(value)) return "—";

  const sign = value < 0 ? "-" : "";
  const absolute = Math.abs(value);

  if (absolute >= 1000000) return `${sign}$${(absolute / 1000000).toFixed(1)}M`;
  if (absolute >= 1000) return `${sign}$${Math.round(absolute / 1000)}k`;
  return `${sign}$${Math.round(absolute)}`;
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  prefix,
  suffix,
  hint,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
  hint?: string;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[12.5px] text-bone-muted">{label}</span>
        <span className="font-mono text-[11px] text-acid">
          {prefix}
          {value}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-2 h-1 w-full cursor-pointer accent-acid"
      />
      {hint ? (
        <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.04em] text-bone-muted/50">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[8px] uppercase tracking-[0.08em] text-bone-muted">
        {label}
      </span>
      <div className="mt-1.5 flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2.5">
        <span className="text-[11px] text-bone-muted">$</span>
        <input
          type="number"
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="h-9 w-full bg-transparent text-[13px] text-bone focus:outline-none"
        />
      </div>
    </label>
  );
}

function Kpi({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-card p-5">
      <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-bone-muted">
        {label}
      </div>
      <div className="mt-3 text-2xl font-medium leading-none tracking-[-0.04em] text-acid md:text-3xl">
        {value}
      </div>
      <div className="mt-2 font-mono text-[8px] uppercase tracking-[0.06em] text-bone-muted/60">
        {note}
      </div>
    </div>
  );
}

function KpiSmall({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-black/20 p-3">
      <div className="font-mono text-[8px] uppercase tracking-[0.08em] text-bone-muted">
        {label}
      </div>
      <div className="mt-1.5 text-[15px] font-medium text-bone">{value}</div>
    </div>
  );
}

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-white/10 bg-ink-2 px-3 py-2 shadow-xl">
      <div className="font-mono text-[8px] uppercase tracking-[0.12em] text-bone-muted">
        {label}
      </div>
      {payload.map((entry: any) => (
        <div
          key={entry.dataKey}
          className="mt-1 flex items-center justify-between gap-5 text-[11px]"
        >
          <span style={{ color: entry.color }}>{entry.name}</span>
          <span className="text-bone">
            {entry.dataKey === "mrr" || entry.dataKey === "mediaCum"
              ? `$${Number(entry.value).toLocaleString()}`
              : Number(entry.value).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

export function DocentForecast() {
  const [price, setPrice] = useState(29);
  const [churn, setChurn] = useState(6);
  const [conversion, setConversion] = useState(15);
  const [visitorConversion, setVisitorConversion] = useState(25);
  const [mediaSpend, setMediaSpend] = useState(50);
  const [paidShare, setPaidShare] = useState(0);
  const [monthlyBurn, setMonthlyBurn] = useState(40000);
  const [startingCash, setStartingCash] = useState(500000);
  const [active, setActive] = useState("base");

  const model = useMemo(() => {
    const churnRate = churn / 100;
    const paidRate = conversion / 100;
    const visitorRate = visitorConversion / 100;
    const paidMix = paidShare / 100;

    const peak = solvePeak(churnRate, TARGET, MONTHS);

    const paying: number[] = [];
    const mrr: number[] = [];
    const cumulativePaid: number[] = [];
    const media: number[] = [];
    const cash: number[] = [];
    const netBurn: number[] = [];

    let stock = 0;
    let cumPaid = 0;
    let currentCash = startingCash;
    let breakEvenMonth: number | null = null;
    let runwayMonth: number | null = null;

    for (let month = 1; month <= MONTHS; month += 1) {
      const adds = peak * (month / MONTHS);
      stock = stock * (1 - churnRate) + adds;
      cumPaid += adds;

      const revenue = stock * price;
      const spend = adds * paidMix * mediaSpend;
      const burn = monthlyBurn + spend - revenue;
      currentCash -= burn;

      paying.push(stock);
      mrr.push(revenue);
      cumulativePaid.push(cumPaid);
      media.push(spend);
      cash.push(currentCash);
      netBurn.push(burn);

      if (breakEvenMonth === null && revenue >= monthlyBurn + spend) {
        breakEvenMonth = month;
      }
      if (runwayMonth === null && currentCash < 0) {
        runwayMonth = month;
      }
    }

    const ltv = (price * GROSS_MARGIN) / churnRate;
    const payback = mediaSpend > 0 ? mediaSpend / (price * GROSS_MARGIN) : 0;
    const ltvSpend = mediaSpend > 0 ? ltv / mediaSpend : Number.POSITIVE_INFINITY;
    const mrr24 = paying[MONTHS - 1] * price;
    const arr24 = mrr24 * 12;
    const cumulativeMedia = media.reduce((total, value) => total + value, 0);
    const peakSignups = peak / paidRate;
    const peakVisitors = peakSignups / visitorRate;

    const chart = paying.map((value, index) => ({
      month: `M${index + 1}`,
      paying: Math.round(value),
      mrr: Math.round(mrr[index]),
      mediaCum: Math.round(
        media.slice(0, index + 1).reduce((total, item) => total + item, 0),
      ),
    }));

    const milestones = [5, 11, 17, 23].map((index) => ({
      month: `M${index + 1}`,
      paying: Math.round(paying[index]),
      mrr: Math.round(mrr[index]),
      cumulativePaid: Math.round(cumulativePaid[index]),
      media: Math.round(
        media.slice(0, index + 1).reduce((total, value) => total + value, 0),
      ),
    }));

    return {
      peak,
      paying,
      mrr,
      cash,
      netBurn,
      ltv,
      payback,
      ltvSpend,
      mrr24,
      arr24,
      cumulativePaid: cumulativePaid[MONTHS - 1],
      cumulativeMedia,
      peakSignups,
      peakVisitors,
      cashAt24: cash[MONTHS - 1],
      chart,
      milestones,
      breakEvenMonth,
      runwayMonth,
    };
  }, [price, churn, conversion, visitorConversion, mediaSpend, paidShare, monthlyBurn, startingCash]);

  function applyScenario(scenario: Scenario) {
    setPrice(scenario.price);
    setChurn(scenario.churn);
    setConversion(scenario.conversion);
    setVisitorConversion(scenario.visitorConversion);
    setMediaSpend(scenario.mediaSpend);
    setPaidShare(scenario.paidShare);
    setMonthlyBurn(scenario.monthlyBurn);
    setStartingCash(scenario.startingCash);
    setActive(scenario.id);
  }

  function touch() {
    setActive("custom");
  }

  return (
    <div className="container-page pb-24">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] py-4">
        <Link
          href="/docent"
          className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-bone-muted transition-colors hover:text-acid"
        >
          <ArrowLeft className="h-3 w-3" /> Back to the Growth Room
        </Link>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-bone-muted/60">
          Forecast v0.1 · Private
        </span>
      </div>

      <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="eyebrow text-acid">24-month model</div>
          <h1 className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.6vw,3.6rem)] text-bone">
            The base case, <span className="serif-accent text-acid">with the levers exposed.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-bone-muted">
            5,000 paying is the base case, not a promise. Move price, churn, media
            spend, and the mix. The model shows what has to be true, what it costs,
            and how long the cash lasts.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SCENARIOS.map((scenario) => (
            <button
              key={scenario.id}
              type="button"
              onClick={() => applyScenario(scenario)}
              className={cn(
                "rounded-full border px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.08em] transition-colors",
                active === scenario.id
                  ? "border-acid bg-acid text-ink"
                  : "border-white/10 text-bone-muted hover:border-acid/40 hover:text-acid",
              )}
            >
              {scenario.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi
          label="Paying at M24"
          value={Math.round(model.paying[MONTHS - 1]).toLocaleString()}
          note="24-month target"
        />
        <Kpi
          label="MRR at M24"
          value={formatMoney(model.mrr24)}
          note={`${formatMoney(model.arr24)} ARR`}
        />
        <Kpi
          label="LTV / media spend"
          value={
            model.ltvSpend === Number.POSITIVE_INFINITY
              ? "—"
              : `${model.ltvSpend.toFixed(1)}x`
          }
          note={`Payback ${model.payback.toFixed(1)} months`}
        />
        <Kpi
          label="Runway"
          value={model.runwayMonth ? `M${model.runwayMonth}` : "24+"}
          note={
            model.breakEvenMonth
              ? `Break-even M${model.breakEvenMonth}`
              : "No break-even in 24m"
          }
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-2xl border border-white/[0.08] bg-card p-5">
          <div className="eyebrow text-acid">Assumptions</div>

          <div className="mt-5 space-y-5">
            <Slider
              label="Monthly price"
              value={price}
              min={9}
              max={99}
              step={1}
              prefix="$"
              onChange={(value) => {
                setPrice(value);
                touch();
              }}
            />
            <Slider
              label="Monthly churn"
              value={churn}
              min={3}
              max={12}
              step={1}
              suffix="%"
              onChange={(value) => {
                setChurn(value);
                touch();
              }}
            />
            <Slider
              label="Signup → paid"
              value={conversion}
              min={3}
              max={35}
              step={1}
              suffix="%"
              onChange={(value) => {
                setConversion(value);
                touch();
              }}
            />
            <Slider
              label="Visitor → signup"
              value={visitorConversion}
              min={8}
              max={45}
              step={1}
              suffix="%"
              onChange={(value) => {
                setVisitorConversion(value);
                touch();
              }}
            />
            <Slider
              label="Media spend / new paying"
              value={mediaSpend}
              min={0}
              max={100}
              step={5}
              prefix="$"
              hint="Per new paying user, not a monthly budget"
              onChange={(value) => {
                setMediaSpend(value);
                touch();
              }}
            />
            <Slider
              label="Paid acquisition share"
              value={paidShare}
              min={0}
              max={100}
              step={5}
              suffix="%"
              hint="Changes media spend and runway, not the paying curve"
              onChange={(value) => {
                setPaidShare(value);
                touch();
              }}
            />
          </div>

          <div className="mt-5 border-t border-white/[0.06] pt-4">
            <div className="eyebrow text-acid">Runway</div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <NumberField
                label="Monthly burn"
                value={monthlyBurn}
                onChange={(value) => {
                  setMonthlyBurn(value);
                  touch();
                }}
              />
              <NumberField
                label="Starting cash"
                value={startingCash}
                onChange={(value) => {
                  setStartingCash(value);
                  touch();
                }}
              />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-card p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div className="eyebrow text-acid">24-month projection</div>
            <div className="flex flex-wrap gap-4 font-mono text-[8px] uppercase tracking-[0.08em]">
              <span className="text-acid">● Paying</span>
              <span className="text-mint">● MRR</span>
              <span className="text-ember">● Media (cum.)</span>
            </div>
          </div>

          <div className="mt-4 h-[360px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={model.chart}
                margin={{ top: 8, right: 4, left: -8, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="docentPayingFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c9f25f" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="#c9f25f" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: "#a4a99b", fontSize: 9 }}
                  axisLine={false}
                  tickLine={false}
                  interval={3}
                />
                <YAxis
                  yAxisId="left"
                  tick={{ fill: "#a4a99b", fontSize: 9 }}
                  axisLine={false}
                  tickLine={false}
                  width={38}
                  tickFormatter={(value: number) => formatNumber(value)}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fill: "#a4a99b", fontSize: 9 }}
                  axisLine={false}
                  tickLine={false}
                  width={48}
                  tickFormatter={(value: number) => `$${Math.round(value / 1000)}k`}
                />
                <Tooltip content={<ChartTooltip />} />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="paying"
                  stroke="#c9f25f"
                  strokeWidth={2}
                  fill="url(#docentPayingFill)"
                  name="Paying"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="mrr"
                  stroke="#8ce8c2"
                  strokeWidth={1.5}
                  dot={false}
                  name="MRR"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="mediaCum"
                  stroke="#ff7a45"
                  strokeWidth={1.5}
                  dot={false}
                  name="Cumulative media"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-2xl border border-white/[0.08] bg-card p-5">
          <div className="eyebrow text-acid">Milestones</div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left">
              <thead>
                <tr>
                  {["Month", "Paying", "MRR", "Cumulative paid", "Media spend"].map(
                    (heading) => (
                      <th
                        key={heading}
                        className="border-b border-white/[0.08] pb-2 font-mono text-[8px] font-normal uppercase tracking-[0.12em] text-bone-muted"
                      >
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {model.milestones.map((row) => (
                  <tr key={row.month} className="border-b border-white/[0.06] last:border-b-0">
                    <td className="py-3 font-mono text-[9px] text-acid">{row.month}</td>
                    <td className="py-3 text-[12.5px] text-bone">
                      {row.paying.toLocaleString()}
                    </td>
                    <td className="py-3 text-[12.5px] text-bone-muted">
                      {formatMoney(row.mrr)}
                    </td>
                    <td className="py-3 text-[12.5px] text-bone-muted">
                      {row.cumulativePaid.toLocaleString()}
                    </td>
                    <td className="py-3 text-[12.5px] text-bone-muted">
                      {formatMoney(row.media)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-card p-5">
          <div className="eyebrow text-acid">What has to be true</div>
          <ul className="mt-4 space-y-3 text-[13px] leading-relaxed text-bone-muted">
            <li>
              Peak month:{" "}
              <strong className="font-medium text-bone">
                ~{Math.round(model.peak)} new paying
              </strong>
            </li>
            <li>
              Peak signups:{" "}
              <strong className="font-medium text-bone">
                ~{formatNumber(model.peakSignups)} / month
              </strong>
            </li>
            <li>
              Peak visitors:{" "}
              <strong className="font-medium text-bone">
                ~{formatNumber(model.peakVisitors)} / month
              </strong>
            </li>
            <li>
              Cumulative paid conversions:{" "}
              <strong className="font-medium text-bone">
                ~{formatNumber(model.cumulativePaid)}
              </strong>
            </li>
            <li>
              Cumulative media:{" "}
              <strong className="font-medium text-bone">
                {formatMoney(model.cumulativeMedia)}
              </strong>
            </li>
          </ul>
          <p className="mt-4 border-t border-white/[0.06] pt-3 text-[12px] leading-relaxed text-bone-muted">
            If the visitor number is not believable, the price or the wedge is wrong.
            That is the conversation.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.08] bg-card p-5">
          <div className="eyebrow text-acid">Runway</div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <KpiSmall
              label="Break-even"
              value={model.breakEvenMonth ? `M${model.breakEvenMonth}` : "—"}
            />
            <KpiSmall label="Cash at M24" value={formatMoney(model.cashAt24)} />
            <KpiSmall label="Monthly burn" value={formatMoney(monthlyBurn)} />
            <KpiSmall label="Media spend" value={formatMoney(model.cumulativeMedia)} />
          </div>
          <p className="mt-4 text-[12px] leading-relaxed text-bone-muted">
            Media spend is included in the burn. The model uses an 80% gross margin and
            does not include COGS beyond that.
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-card p-5">
          <div className="eyebrow text-acid">Unit economics</div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <KpiSmall label="LTV" value={formatMoney(model.ltv)} />
            <KpiSmall
              label="Media payback"
              value={model.payback > 0 ? `${model.payback.toFixed(1)} months` : "—"}
            />
            <KpiSmall
              label="LTV / media spend"
              value={
                model.ltvSpend === Number.POSITIVE_INFINITY
                  ? "—"
                  : `${model.ltvSpend.toFixed(1)}x`
              }
            />
            <KpiSmall label="Gross margin" value="80%" />
          </div>
          <p className="mt-4 text-[12px] leading-relaxed text-bone-muted">
            LTV = price × gross margin ÷ churn. Payback = media spend ÷ (price × gross margin).
          </p>
        </div>
      </div>

      <p className="mt-6 max-w-3xl font-mono text-[8px] leading-relaxed tracking-[0.06em] text-bone-muted/60">
        This is an example, not the forecast. The real version should be built from
        Docent&apos;s actual numbers, goals, and KPIs — and then used as the north star
        for growth: which levers to pull, which channels to fund, and what has to be
        true at each milestone. We rebuild it in Forecast in week one.
      </p>
    </div>
  );
}
