"use client";

import { useEffect, useState } from "react";
import { Dialog } from "radix-ui";
import { ArrowRight, Menu, X } from "lucide-react";
import { LogoMark, navItems } from "@/components/brand";
import { ThemeMenu } from "@/components/theme-menu";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[0.18em]"
          aria-label="NEXORA home"
        >
          <LogoMark />
          NEXORA
        </a>

        <nav aria-label="Primary" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <ThemeMenu />
          <a
            href="#briefing"
            className="ml-1 hidden items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85 sm:inline-flex"
          >
            Today&apos;s briefing
          </a>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
              className="inline-flex size-10 items-center justify-center rounded-full text-foreground hover:bg-surface-muted md:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" aria-hidden />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm" />
              <Dialog.Content className="fixed inset-x-0 top-0 z-50 max-h-dvh overflow-y-auto rounded-b-3xl border-b border-border bg-background px-4 pb-8 pt-3 shadow-2xl">
                <div className="flex h-12 items-center justify-between">
                  <Dialog.Title className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[0.18em]">
                    <LogoMark />
                    NEXORA
                  </Dialog.Title>
                  <Dialog.Close
                    className="inline-flex size-10 items-center justify-center rounded-full hover:bg-surface-muted"
                    aria-label="Close menu"
                  >
                    <X className="size-5" aria-hidden />
                  </Dialog.Close>
                </div>
                <Dialog.Description className="sr-only">
                  Jump to a section of the NEXORA homepage.
                </Dialog.Description>
                <nav aria-label="Mobile" className="mt-4">
                  <ul className="divide-y divide-border border-y border-border">
                    {navItems.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between py-4 text-2xl font-medium tracking-tight"
                        >
                          {item.label}
                          <ArrowRight className="size-5 text-subtle" aria-hidden />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <a
                  href="#briefing"
                  onClick={() => setOpen(false)}
                  className="mt-6 flex items-center justify-center rounded-full bg-foreground px-5 py-3.5 text-base font-medium text-background"
                >
                  Today&apos;s briefing
                </a>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
