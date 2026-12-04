import type { Metadata } from "next";

import { DocentForecastGate } from "@/components/docent-forecast-gate";

export const metadata: Metadata = {
  title: "Docent — Growth Forecast",
  description: "Private 24-month growth model.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DocentForecastPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-8 pt-32 md:pb-10 md:pt-40">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-70" />
        <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-acid/[0.05] blur-[120px]" />

        <div className="container-page relative">
          <div className="eyebrow flex items-center gap-3">
            <span className="text-acid">01</span>
            <span className="h-px w-10 bg-white/20" />
            <span>Project D / Forecast</span>
          </div>

          <h1 className="display mt-6 max-w-4xl text-[clamp(2.2rem,4.6vw,3.9rem)] text-bone">
            The 24-month model.{" "}
            <span className="serif-accent text-acid">Move the assumptions.</span>
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-bone-muted">
            <span>Draft v0.1</span>
            <span className="h-3 w-px bg-white/10" />
            <span>December 2026</span>
            <span className="h-3 w-px bg-white/10" />
            <span>Unlisted · password</span>
          </div>

          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-bone-muted md:text-base">
            5,000 paying is the base case, not a promise. This is the model behind the
            Growth Room: price, churn, media spend, LTV, payback, runway.
          </p>
        </div>
      </section>

      <DocentForecastGate />
    </>
  );
}
