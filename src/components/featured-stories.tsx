"use client";

import { useState } from "react";
import { Dialog } from "radix-ui";
import { ArrowUpRight, Clock, Link2, X } from "lucide-react";
import { stories, type Story } from "@/lib/sample-data";
import { SampleBadge } from "@/components/section";
import { cn } from "@/lib/utils";

function StoryMeta({ story, className }: { story: Story; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-subtle", className)}>
      <span className="inline-flex items-center gap-1">
        <Clock className="size-3.5" aria-hidden />
        {story.readMinutes} min read
      </span>
      <span className="inline-flex items-center gap-1">
        <Link2 className="size-3.5" aria-hidden />
        {story.sources.length} {story.sources.length === 1 ? "source" : "sources"}
      </span>
      <span>{story.publishedLabel}</span>
    </p>
  );
}

function StoryCard({
  story,
  lead,
  onOpen,
}: {
  story: Story;
  lead?: boolean;
  onOpen: (story: Story) => void;
}) {
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-xl hover:shadow-black/5",
        lead && "lg:row-span-2",
      )}
    >
      <div
        className={cn("grain relative", lead ? "aspect-[16/10] lg:aspect-auto lg:flex-1" : "aspect-[16/9]")}
        style={{ background: story.art }}
        aria-hidden
      >
        <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
          {story.category}
        </span>
      </div>
      <div className={cn("flex flex-col gap-3 p-5 sm:p-6", lead && "lg:p-8")}>
        <h3
          className={cn(
            "text-balance font-semibold tracking-[-0.02em]",
            lead ? "text-2xl sm:text-3xl lg:text-[2.1rem] lg:leading-[1.1]" : "text-lg leading-snug",
          )}
        >
          {/* The whole card is clickable via this button's stretched hit area. */}
          <button
            type="button"
            onClick={() => onOpen(story)}
            className="text-left after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring"
          >
            {story.title}
          </button>
        </h3>
        <p className={cn("text-pretty text-muted", lead ? "text-base sm:text-lg" : "text-sm leading-relaxed")}>
          {story.dek}
        </p>
        <StoryMeta story={story} className="mt-1" />
      </div>
    </article>
  );
}

export function FeaturedStories() {
  const [active, setActive] = useState<Story | null>(null);
  const [lead, ...rest] = stories;

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
        <div className="sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:flex">
          <div className="flex w-full flex-col [&>article]:flex-1">
            <StoryCard story={lead} lead onOpen={setActive} />
          </div>
        </div>
        {rest.map((story) => (
          <StoryCard key={story.id} story={story} onOpen={setActive} />
        ))}
      </div>

      <Dialog.Root open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" />
          <Dialog.Content className="fixed inset-x-0 bottom-0 z-50 max-h-[92dvh] overflow-y-auto rounded-t-3xl border border-border bg-background shadow-2xl outline-none sm:inset-x-auto sm:left-1/2 sm:top-1/2 sm:bottom-auto sm:w-[min(40rem,calc(100vw-3rem))] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl">
            {active ? (
              <>
                <div className="grain relative h-36 sm:h-44" style={{ background: active.art }} aria-hidden />
                <Dialog.Close
                  className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-md hover:bg-black/50"
                  aria-label="Close story"
                >
                  <X className="size-5" aria-hidden />
                </Dialog.Close>
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                      {active.category}
                    </span>
                    <SampleBadge />
                  </div>
                  <Dialog.Title className="mt-3 text-balance text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                    {active.title}
                  </Dialog.Title>
                  <Dialog.Description className="mt-3 text-pretty text-base leading-relaxed text-muted">
                    {active.dek}
                  </Dialog.Description>
                  <StoryMeta story={active} className="mt-4" />

                  <div className="mt-6 rounded-2xl bg-accent-soft p-5">
                    <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                      Why it matters
                    </h3>
                    <p className="mt-2 text-pretty leading-relaxed">{active.whyItMatters}</p>
                  </div>

                  <h3 className="mt-6 text-sm font-semibold">Key points</h3>
                  <ul className="mt-2 space-y-2 text-muted">
                    {active.keyPoints.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>

                  <h3 className="mt-6 text-sm font-semibold">Sources</h3>
                  <ul className="mt-2 divide-y divide-border rounded-2xl border border-border">
                    {active.sources.map((source) => (
                      <li key={source.name}>
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-4 px-4 py-3 text-sm hover:bg-surface-muted"
                        >
                          {source.name}
                          <span className="inline-flex items-center gap-1 text-xs text-subtle">
                            Placeholder link
                            <ArrowUpRight className="size-3.5" aria-hidden />
                            <span className="sr-only">(opens in a new tab)</span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-xs text-subtle">
                    The full source-backed reading experience arrives with the Stories milestone.
                  </p>
                </div>
              </>
            ) : null}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
