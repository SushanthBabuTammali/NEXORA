"use client";

import { Moon, Sun } from "lucide-react";
import { setTheme, useIsDark } from "@/lib/preferences";
import { cn } from "@/lib/utils";

/** One tap switches between light and dark. The icon rotates and swaps like a dial. */
export function ThemeToggle({ className, withLabel = false }: { className?: string; withLabel?: boolean }) {
  const dark = useIsDark();
  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={label}
      title={label}
      className={cn(
        "group inline-flex h-10 items-center gap-2.5 rounded-full text-foreground transition-colors hover:bg-surface-muted",
        withLabel ? "px-3" : "w-10 justify-center",
        className,
      )}
    >
      <span className="relative inline-flex size-[22px]">
        <Sun
          aria-hidden
          className={cn(
            "absolute inset-0 size-[22px] transition-all duration-500 [transition-timing-function:cubic-bezier(0.2,0.8,0.2,1)]",
            dark ? "-rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100",
          )}
        />
        <Moon
          aria-hidden
          className={cn(
            "absolute inset-0 size-[22px] transition-all duration-500 [transition-timing-function:cubic-bezier(0.2,0.8,0.2,1)]",
            dark ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-50 opacity-0",
          )}
        />
      </span>
      {withLabel ? <span className="text-sm font-medium">{dark ? "Dark" : "Light"} mode</span> : null}
    </button>
  );
}
