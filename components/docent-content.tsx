import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { GrowthModel } from "@/components/growth-model";
import { cn } from "@/lib/utils";

type CardItem = {
  label?: string;
  title: string;
  body?: string;
  items?: string[];
};

type Block =
  | { type: "p"; text: string }
  | { type: "note"; text: string }
  | { type: "callout"; text: string; text2?: string; note?: string }
  | { type: "cards"; cols?: 2 | 3 | 5; items: CardItem[] }
  | { type: "list"; items: string[] }
  | { type: "warnGrid"; items: string[] }
  | {
      type: "ladder";
      rows: { stage: string; name: string; question: string; gate: string }[];
    }
  | {
      type: "table";
      head: string[];
      rows: Array<{ group: string } | { cells: string[] }>;
    }
  | {
      type: "phases";
      items: { when: string; days: string; title: string; body: string; gate: string }[];
    }
  | { type: "gate"; items: string[]; commitments: string[] }
  | { type: "numbered"; items: string[] }
  | { type: "questions"; items: string[] }
  | { type: "chips"; label: string; items: string[] }
  | { type: "link"; label: string; href: string; description: string }
  | { type: "model" };

type Section = {
  id: string;
  index: string;
  label: string;
  title: string;
  lede?: string;
  lede2?: string;
  blocks: Block[];
};

export type DocentData = {
  sections: Section[];
};

function RichText({ text }: { text: string }) {
  const parts = text.split("*");

  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <span key={index} className="serif-accent text-acid">
            {part}
          </span>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p className="max-w-3xl text-[15px] leading-relaxed text-bone-muted">{block.text}</p>
      );

    case "note":
      return (
        <p className="max-w-3xl font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.06em] text-bone-muted/60">
          {block.text}
        </p>
      );

    case "callout":
      return (
        <div className="max-w-3xl border-l-2 border-acid bg-acid/[0.05] px-5 py-4">
          <p className="text-[15px] leading-relaxed text-bone">{block.text}</p>
          {block.text2 ? (
            <p className="mt-2 text-[15px] leading-relaxed text-bone">{block.text2}</p>
          ) : null}
          {block.note ? (
            <span className="mt-3 block font-mono text-[9px] uppercase tracking-[0.14em] text-bone-muted">
              {block.note}
            </span>
          ) : null}
        </div>
      );

    case "cards":
      return (
        <div
          className={cn(
            "grid gap-3",
            block.cols === 5
              ? "sm:grid-cols-2 lg:grid-cols-5"
              : block.cols === 3
                ? "sm:grid-cols-2 lg:grid-cols-3"
                : "sm:grid-cols-2",
          )}
        >
          {block.items.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/[0.08] bg-card p-5"
            >
              {item.label ? (
                <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-acid">
                  {item.label}
                </div>
              ) : null}
              <h3
                className={cn(
                  "text-[15px] font-medium text-bone",
                  item.label ? "mt-3" : "",
                )}
              >
                {item.title}
              </h3>
              {item.body ? (
                <p className="mt-2 text-[13px] leading-relaxed text-bone-muted">{item.body}</p>
              ) : null}
              {item.items ? (
                <ul className="mt-4 space-y-2">
                  {item.items.map((entry, entryIndex) => (
                    <li
                      key={entryIndex}
                      className="relative pl-4 text-[13px] leading-relaxed text-bone-muted"
                    >
                      <span className="absolute left-0 top-0 text-acid/70">▸</span>
                      {entry}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
      );

    case "list":
      return (
        <ul className="max-w-3xl space-y-2">
          {block.items.map((item, index) => (
            <li
              key={index}
              className="relative pl-4 text-[14px] leading-relaxed text-bone-muted"
            >
              <span className="absolute left-0 top-0 text-acid/70">—</span>
              {item}
            </li>
          ))}
        </ul>
      );

    case "warnGrid":
      return (
        <div className="grid gap-2 sm:grid-cols-2">
          {block.items.map((item, index) => {
            const [head, ...rest] = item.split(":");
            return (
              <div
                key={index}
                className="rounded-xl border border-ember/20 bg-ember/[0.04] px-4 py-3 text-[12.5px] leading-relaxed text-bone-muted"
              >
                <span className="font-medium text-ember">{head}:</span>
                {rest.join(":")}
              </div>
            );
          })}
        </div>
      );

    case "ladder":
      return (
        <div className="overflow-hidden rounded-2xl border border-white/[0.08]">
          <div className="hidden grid-cols-[42px_1fr_1.3fr] border-b border-white/[0.08] bg-white/[0.03] sm:grid">
            {["Stage", "Question", "Gate to move on"].map((heading) => (
              <div
                key={heading}
                className="px-4 py-3 font-mono text-[8px] uppercase tracking-[0.14em] text-bone-muted/70"
              >
                {heading}
              </div>
            ))}
          </div>
          {block.rows.map((row, index) => (
            <div
              key={index}
              className="grid gap-2 border-b border-white/[0.06] p-4 last:border-b-0 sm:grid-cols-[42px_1fr_1.3fr] sm:gap-0 sm:p-0"
            >
              <div className="font-mono text-[9px] text-acid sm:p-4">{row.stage}</div>
              <div className="sm:p-4">
                <div className="text-[13px] font-medium text-bone">{row.name}</div>
                <div className="mt-1 text-[12.5px] leading-relaxed text-bone-muted">
                  {row.question}
                </div>
              </div>
              <div className="font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.04em] text-acid/80 sm:p-4">
                {row.gate}
              </div>
            </div>
          ))}
        </div>
      );

    case "table":
      return (
        <div className="overflow-x-auto rounded-2xl border border-white/[0.08]">
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="bg-white/[0.03]">
                {block.head.map((heading) => (
                  <th
                    key={heading}
                    className="border-b border-white/[0.08] px-4 py-3 font-mono text-[8px] font-normal uppercase tracking-[0.14em] text-bone-muted"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, index) => {
                if ("group" in row) {
                  return (
                    <tr key={index}>
                      <td
                        colSpan={block.head.length}
                        className="bg-acid/[0.04] px-4 py-2 font-mono text-[8px] uppercase tracking-[0.16em] text-acid"
                      >
                        {row.group}
                      </td>
                    </tr>
                  );
                }

                return (
                  <tr key={index} className="border-t border-white/[0.06]">
                    {row.cells.map((cell, cellIndex) => (
                      <td
                        key={cellIndex}
                        className={cn(
                          "px-4 py-3 text-[12px] leading-relaxed text-bone-muted",
                          cellIndex === 0 && "font-medium text-bone",
                          cellIndex === row.cells.length - 1 &&
                            "font-mono text-[9px] uppercase tracking-[0.03em] text-ember/90",
                        )}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );

    case "phases":
      return (
        <div className="space-y-3">
          {block.items.map((phase, index) => (
            <div
              key={index}
              className="grid gap-4 rounded-2xl border border-white/[0.08] bg-card p-5 sm:grid-cols-[150px_1fr]"
            >
              <div className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-acid">
                {phase.when}
                <span className="mt-2 block text-[8px] tracking-[0.06em] text-bone-muted">
                  {phase.days}
                </span>
              </div>
              <div>
                <h3 className="text-[17px] font-medium text-bone">{phase.title}</h3>
                <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-bone-muted">
                  {phase.body}
                </p>
                <p className="mt-3 border-t border-white/[0.06] pt-3 font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.05em] text-acid/80">
                  {phase.gate}
                </p>
              </div>
            </div>
          ))}
        </div>
      );

    case "gate":
      return (
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <ul className="divide-y divide-white/[0.06]">
            {block.items.map((item, index) => (
              <li
                key={index}
                className="flex items-baseline gap-3 py-3 text-[14px] text-bone"
              >
                <span className="font-mono text-[9px] text-acid">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="rounded-2xl border border-white/[0.08] bg-card p-5">
            <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-acid">
              What I commit to
            </div>
            <ul className="mt-4 space-y-2">
              {block.commitments.map((commitment, index) => (
                <li
                  key={index}
                  className="relative pl-4 text-[13px] leading-relaxed text-bone-muted"
                >
                  <span className="absolute left-0 top-0 text-acid/70">▸</span>
                  {commitment}
                </li>
              ))}
            </ul>
          </div>
        </div>
      );

    case "numbered":
      return (
        <ol className="max-w-3xl divide-y divide-white/[0.06]">
          {block.items.map((item, index) => (
            <li
              key={index}
              className="grid grid-cols-[34px_1fr] gap-4 py-4 text-[14px] leading-relaxed text-bone-muted"
            >
              <span className="pt-0.5 font-mono text-[9px] text-acid">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );

    case "questions":
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {block.items.map((question, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/[0.08] bg-card p-5 text-[13px] leading-relaxed text-bone"
            >
              <div className="mb-2 font-mono text-[8px] tracking-[0.12em] text-acid">
                Q{index + 1}
              </div>
              {question}
            </div>
          ))}
        </div>
      );

    case "chips":
      return (
        <div className="rounded-2xl border border-dashed border-white/[0.12] p-5">
          <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-bone-muted">
            {block.label}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {block.items.map((item, index) => (
              <span
                key={index}
                className="rounded-full border border-white/[0.08] px-3 py-1 font-mono text-[8.5px] uppercase tracking-[0.04em] text-bone-muted"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      );

    case "link":
      return (
        <Link
          href={block.href}
          className="group flex max-w-3xl items-center justify-between gap-5 rounded-2xl border border-acid/25 bg-acid/[0.05] p-5 transition-colors hover:border-acid/50 hover:bg-acid/[0.08]"
        >
          <div>
            <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-acid">
              {block.label}
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-bone-muted">
              {block.description}
            </p>
          </div>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-acid transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      );

    case "model":
      return <GrowthModel />;

    default:
      return null;
  }
}

export function DocentContent({ data }: { data: DocentData }) {
  return (
    <div className="pb-24">
      <div className="container-page">
        <div className="flex flex-wrap gap-x-5 gap-y-2 border-y border-white/[0.08] py-4">
          {data.sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="font-mono text-[9px] uppercase tracking-[0.12em] text-bone-muted transition-colors hover:text-acid"
            >
              <span className="text-acid/60">{section.index}</span> {section.label}
            </a>
          ))}
          <Link
            href="/docent/forecast"
            className="group ml-auto inline-flex items-center gap-1.5 rounded-full border border-acid/25 bg-acid/[0.05] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-acid transition-colors hover:border-acid/50 hover:bg-acid/[0.1]"
          >
            Forecast
            <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      {data.sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="container-page scroll-mt-28 py-14 md:py-20"
        >
          <div className="border-t border-white/[0.08] pt-5">
            <div className="eyebrow flex items-center gap-3">
              <span className="text-acid">{section.index}</span>
              <span className="h-px w-8 bg-white/20" />
              <span>{section.label}</span>
            </div>
            <h2 className="display mt-5 max-w-4xl text-[clamp(2rem,4vw,3.4rem)] text-bone">
              <RichText text={section.title} />
            </h2>
            {section.lede ? (
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-bone-muted">
                {section.lede}
              </p>
            ) : null}
            {section.lede2 ? (
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-bone-muted">
                {section.lede2}
              </p>
            ) : null}
          </div>

          <div className="mt-8 space-y-5">
            {section.blocks.map((block, index) => (
              <BlockView key={index} block={block} />
            ))}
          </div>
        </section>
      ))}

      <div className="container-page">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] py-8 font-mono text-[8px] uppercase tracking-[0.1em] text-bone-muted/50">
          <span>Private draft · Project D</span>
          <span>Fernando Guerra · December 2026</span>
        </div>
      </div>
    </div>
  );
}
