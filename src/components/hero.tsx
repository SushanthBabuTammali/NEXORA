import { ArrowRight } from "lucide-react";
import { Orb } from "@/components/orb";
import { MotionToggle } from "@/components/motion-toggle";
import { SAMPLE_DATE_LABEL } from "@/lib/sample-data";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-8 sm:px-6 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:px-8 lg:pb-24 lg:pt-20"
    >
      <div className="relative z-10 order-2 lg:order-1">
        <p className="rise font-mono text-xs uppercase tracking-[0.22em] text-accent">
          Understand what&apos;s next.
        </p>
        <h1
          id="hero-title"
          className="rise mt-5 text-balance text-[clamp(2.6rem,7.4vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.035em]"
          style={{ "--rise-delay": "60ms" } as React.CSSProperties}
        >
          The future of AI.{" "}
          <span className="bg-[linear-gradient(100deg,var(--orb-a),var(--orb-b)_45%,var(--orb-c))] bg-clip-text text-transparent">
            Beautifully understood.
          </span>
        </h1>
        <p
          className="rise mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted sm:text-xl"
          style={{ "--rise-delay": "120ms" } as React.CSSProperties}
        >
          The stories, models, companies, and ideas shaping artificial intelligence, explained
          clearly with every source in view.
        </p>
        <div
          className="rise mt-9 flex flex-wrap items-center gap-3"
          style={{ "--rise-delay": "180ms" } as React.CSSProperties}
        >
          <a
            href="#stories"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-[15px] font-medium text-background transition-opacity hover:opacity-85"
          >
            Explore today&apos;s stories
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>
          <a
            href="#models"
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3.5 text-[15px] font-medium transition-colors hover:bg-surface-muted"
          >
            Browse models
          </a>
        </div>
        <p className="mt-10 font-mono text-[11px] uppercase tracking-wider text-subtle">
          {SAMPLE_DATE_LABEL} · Local preview with sample content
        </p>
      </div>

      <div className="relative order-1 mx-auto w-[min(72vw,22rem)] sm:w-[min(60vw,26rem)] lg:order-2 lg:w-full lg:max-w-[32rem]">
        <Orb className="w-full" />
        <div className="absolute -bottom-2 right-0 sm:bottom-2 lg:-right-2">
          <MotionToggle />
        </div>
      </div>
    </section>
  );
}
