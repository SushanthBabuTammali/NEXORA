import { BadgeCheck } from "lucide-react";
import { sources, type SourceId } from "@/lib/feed-core";
import { cn } from "@/lib/utils";

export function SourceAvatar({ id, size = 40, className }: { id: SourceId; size?: number; className?: string }) {
  const source = sources[id];
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white shadow-[inset_0_-2px_6px_rgb(0_0_0/0.25)]",
        className,
      )}
      style={{ background: source.avatar, width: size, height: size, fontSize: size * 0.34 }}
    >
      {source.initials}
    </span>
  );
}

export function PersonAvatar({
  name,
  hue,
  size = 36,
  className,
}: {
  name: string;
  hue: number;
  size?: number;
  className?: string;
}) {
  const initials = name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <span
      aria-hidden
      className={cn("inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white", className)}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `linear-gradient(135deg, oklch(0.68 0.15 ${hue}), oklch(0.5 0.16 ${hue + 40}))`,
      }}
    >
      {initials || "Y"}
    </span>
  );
}

export function Verified({ className }: { className?: string }) {
  return <BadgeCheck className={cn("size-[17px] shrink-0 fill-accent text-background", className)} aria-label="Verified source" />;
}
