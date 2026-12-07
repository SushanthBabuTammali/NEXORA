import { cn } from "@/lib/utils";

export function SampleBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-dashed border-border-strong px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-subtle",
        className,
      )}
    >
      Sample content
    </span>
  );
}

export function PreviewBadge() {
  return (
    <span className="inline-flex items-center rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent">
      Preview
    </span>
  );
}

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  preview?: boolean;
  aside?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  preview,
  aside,
  className,
  children,
}: SectionProps) {
  const titleId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn("mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24", className)}
    >
      <div className="flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{eyebrow}</p>
            {preview ? <PreviewBadge /> : null}
            <SampleBadge />
          </div>
          <h2
            id={titleId}
            className="mt-4 text-balance text-3xl font-semibold tracking-[-0.025em] sm:text-4xl lg:text-5xl"
          >
            {title}
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
        </div>
        {aside ? <div className="shrink-0">{aside}</div> : null}
      </div>
      <div className="mt-10 sm:mt-12">{children}</div>
    </section>
  );
}
