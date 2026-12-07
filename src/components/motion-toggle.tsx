"use client";

import { Pause, Play } from "lucide-react";
import { setMotionPaused, useMotionPaused } from "@/lib/preferences";

export function MotionToggle() {
  const paused = useMotionPaused();

  return (
    <button
      type="button"
      onClick={() => setMotionPaused(!paused)}
      aria-pressed={paused}
      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/70 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted backdrop-blur transition-colors hover:text-foreground"
    >
      {paused ? <Play className="size-3" aria-hidden /> : <Pause className="size-3" aria-hidden />}
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}
