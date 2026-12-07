import { cn } from "@/lib/utils";

/** The NEXORA orb: pure CSS layers, animated with transforms only. */
export function Orb({ className }: { className?: string }) {
  return (
    <div className={cn("orb", className)} aria-hidden>
      <div className="orb__glow" />
      <div className="orb__ring orb__ring--outer">
        <span className="orb__satellite" />
      </div>
      <div className="orb__float">
        <div className="orb__ring" />
        <div className="orb__core">
          <div className="orb__swirl" />
          <div className="orb__swirl orb__swirl--reverse" />
        </div>
        <div className="orb__sheen" />
      </div>
    </div>
  );
}
