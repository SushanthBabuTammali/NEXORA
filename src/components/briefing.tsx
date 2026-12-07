import { Sparkles } from "lucide-react";
import { briefing, SAMPLE_DATE_LABEL } from "@/lib/sample-data";
import { SampleBadge } from "@/components/section";

export function Briefing() {
  return (
    <section
      id="briefing"
      aria-labelledby="briefing-title"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:p-10">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,var(--orb-glow),transparent)]"
        />
        <div className="relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                <Sparkles className="size-3.5" aria-hidden />
                Daily intelligence
              </p>
              <SampleBadge />
            </div>
            <h2
              id="briefing-title"
              className="mt-4 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl"
            >
              Today in three minutes
            </h2>
            <p className="mt-2 text-sm text-subtle">{SAMPLE_DATE_LABEL}</p>
          </div>
          <ol className="grid gap-5">
            {briefing.map((item, index) => (
              <li key={item} className="flex gap-4">
                <span className="font-mono text-sm tabular-nums text-subtle">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-pretty text-base leading-relaxed sm:text-lg">{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
