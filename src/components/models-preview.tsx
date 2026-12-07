"use client";

import { useState } from "react";
import { ToggleGroup } from "radix-ui";
import { models, type Model } from "@/lib/sample-data";

type Metric = keyof Model["scores"];

const metrics: { value: Metric; label: string }[] = [
  { value: "reasoning", label: "Reasoning" },
  { value: "speed", label: "Speed" },
  { value: "cost", label: "Affordability" },
];

export function ModelsPreview() {
  const [metric, setMetric] = useState<Metric>("reasoning");
  const metricLabel = metrics.find((m) => m.value === metric)!.label;
  const ranked = [...models].sort((a, b) => b.scores[metric] - a.scores[metric]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p id="compare-label" className="text-sm text-muted">
          Compare by
        </p>
        <ToggleGroup.Root
          type="single"
          value={metric}
          onValueChange={(value) => value && setMetric(value as Metric)}
          aria-labelledby="compare-label"
          className="inline-flex w-full rounded-full border border-border bg-surface-muted p-1 sm:w-auto"
        >
          {metrics.map((m) => (
            <ToggleGroup.Item
              key={m.value}
              value={m.value}
              className="flex-1 rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-foreground data-[state=on]:bg-surface data-[state=on]:text-foreground data-[state=on]:shadow-sm sm:flex-none"
            >
              {m.label}
            </ToggleGroup.Item>
          ))}
        </ToggleGroup.Root>
      </div>

      <ol className="mt-6 grid gap-5 lg:grid-cols-3" aria-label={`Models ranked by ${metricLabel}`}>
        {ranked.map((model, index) => (
          <li
            key={model.id}
            className="flex flex-col rounded-3xl border border-border bg-surface p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                  #{index + 1} · {model.maker}
                </p>
                <h3 className="mt-1.5 text-xl font-semibold tracking-tight">{model.name}</h3>
              </div>
              <span className="shrink-0 rounded-full border border-border px-2.5 py-1 text-xs text-muted">
                {model.access}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{model.summary}</p>

            <div className="mt-5">
              <div className="flex items-baseline justify-between text-sm">
                <span className="text-muted">{metricLabel}</span>
                <span className="font-mono tabular-nums">{model.scores[metric]}</span>
              </div>
              <div
                className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-muted"
                role="meter"
                aria-label={`${model.name} ${metricLabel} score`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={model.scores[metric]}
              >
                <div
                  className="h-full origin-left rounded-full bg-[linear-gradient(90deg,var(--orb-a),var(--orb-b))] transition-transform duration-500 ease-out"
                  style={{ transform: `scaleX(${model.scores[metric] / 100})` }}
                />
              </div>
            </div>

            <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-border pt-5 text-sm">
              <div>
                <dt className="text-xs text-subtle">Released</dt>
                <dd className="mt-1">{model.released}</dd>
              </div>
              <div>
                <dt className="text-xs text-subtle">Context</dt>
                <dd className="mt-1">{model.contextTokens}</dd>
              </div>
              <div>
                <dt className="text-xs text-subtle">Inputs</dt>
                <dd className="mt-1">{model.modalities.length}</dd>
              </div>
            </dl>

            <div className="mt-5 border-t border-border pt-5">
              <h4 className="text-xs text-subtle">Release history</h4>
              <ol className="mt-3 space-y-2.5">
                {model.history.map((entry) => (
                  <li key={entry.version} className="flex items-baseline gap-3 text-sm">
                    <span className="w-16 shrink-0 font-mono text-xs text-subtle">{entry.date}</span>
                    <span>
                      <span className="font-medium">{entry.version}</span>
                      <span className="text-muted"> · {entry.note}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs text-subtle">
        Scores are illustrative sample values out of 100, not real benchmark results.
      </p>
    </div>
  );
}
