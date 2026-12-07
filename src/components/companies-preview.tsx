import { Building2 } from "lucide-react";
import { companies } from "@/lib/sample-data";

export function CompaniesPreview() {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {companies.map((company) => (
        <li key={company.id} className="flex flex-col rounded-3xl border border-border bg-surface p-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-surface-muted text-muted">
              <Building2 className="size-5" aria-hidden />
            </span>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">{company.name}</h3>
              <p className="text-sm text-muted">{company.focus}</p>
            </div>
          </div>
          <p className="mt-5 text-sm">
            <span className="text-subtle">{company.leader.role}: </span>
            {company.leader.name}
          </p>
          <p className="mt-3 rounded-2xl bg-surface-muted p-4 text-sm leading-relaxed">
            <span className="block font-mono text-[11px] uppercase tracking-wider text-subtle">
              Latest
            </span>
            <span className="mt-1 block">{company.latest}</span>
          </p>
          <h4 className="mt-5 text-xs text-subtle">Timeline</h4>
          <ol className="relative mt-3 space-y-3 border-l border-border pl-4">
            {company.timeline.map((entry) => (
              <li key={entry.event} className="relative text-sm">
                <span
                  aria-hidden
                  className="absolute -left-[21px] top-1.5 size-2 rounded-full border-2 border-surface bg-accent"
                />
                <span className="font-mono text-xs text-subtle">{entry.date}</span>
                <span className="block">{entry.event}</span>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ul>
  );
}
