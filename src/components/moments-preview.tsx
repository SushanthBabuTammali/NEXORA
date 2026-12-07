"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Clapperboard } from "lucide-react";
import { moments } from "@/lib/sample-data";

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function MomentsPreview() {
  const scroller = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const update = () =>
      setEdges({
        start: el.scrollLeft <= 4,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scrollByCard = (direction: 1 | -1) => {
    const el = scroller.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * (card.clientWidth + 16), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-sm text-muted">
          Swipe, scroll, or use the arrows. Playback arrives with the Moments milestone.
        </p>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={edges.start}
            aria-label="Previous moments"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border-strong transition-colors hover:bg-surface-muted disabled:opacity-35"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={edges.end}
            aria-label="Next moments"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border-strong transition-colors hover:bg-surface-muted disabled:opacity-35"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      <ul
        ref={scroller}
        tabIndex={0}
        aria-label="Moments, short AI explainer videos"
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-2 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
      >
        {moments.map((moment) => (
          <li
            key={moment.id}
            className="w-[62vw] max-w-64 shrink-0 snap-start sm:w-56 lg:w-60"
          >
            <article
              className="grain relative flex aspect-[9/16] flex-col justify-end overflow-hidden rounded-3xl p-4 text-white"
              style={{ background: moment.art }}
            >
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 to-transparent" aria-hidden />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/35 px-2.5 py-1 font-mono text-[11px] tabular-nums backdrop-blur-md">
                <span className="sr-only">Duration </span>
                {formatDuration(moment.seconds)}
              </span>
              <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] backdrop-blur-md">
                <Clapperboard className="size-3" aria-hidden />
                Soon
              </span>
              <div className="relative">
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/70">
                  {moment.topic}
                </p>
                <h3 className="mt-1.5 text-lg font-semibold leading-tight tracking-tight">
                  {moment.title}
                </h3>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
