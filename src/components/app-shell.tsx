"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, Clapperboard, Home, Mail, MessageCircle, PlaySquare, Search } from "lucide-react";
import { LogoMark } from "@/components/brand";
import { ThemeMenu } from "@/components/theme-menu";
import { openChat } from "@/components/chat-widget";
import { navItems, owner } from "@/lib/site";
import { cn } from "@/lib/utils";

const icons = {
  home: Home,
  search: Search,
  reels: Clapperboard,
  videos: PlaySquare,
  bookmark: Bookmark,
  mail: Mail,
};

function useActive() {
  const pathname = usePathname();
  return (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
}

export function AppShell({ rail, children }: { rail: React.ReactNode; children: React.ReactNode }) {
  const isActive = useActive();
  const pathname = usePathname();
  const immersive = pathname.startsWith("/reels");

  return (
    <div className="mx-auto flex min-h-dvh max-w-[1280px] justify-center">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[80] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
      >
        Skip to content
      </a>

      {/* Left sidebar: icons on tablets, icons + labels on desktops. */}
      <header className="sticky top-0 hidden h-dvh w-[76px] shrink-0 flex-col items-center px-2 py-3 sm:flex xl:w-[260px] xl:items-stretch xl:px-4">
        <Link
          href="/"
          aria-label="NEXORA home"
          className="mb-2 flex size-12 items-center justify-center gap-2.5 rounded-full transition-colors hover:bg-surface-muted xl:w-auto xl:justify-start xl:px-3"
        >
          <LogoMark className="size-7" />
          <span className="hidden text-lg font-semibold tracking-[0.18em] xl:inline">NEXORA</span>
        </Link>
        <nav aria-label="Primary" className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = icons[item.icon];
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                aria-label={item.label}
                className={cn(
                  "group flex size-12 items-center justify-center gap-4 rounded-full text-[19px] transition-colors hover:bg-surface-muted xl:w-auto xl:justify-start xl:px-3",
                  active ? "font-semibold" : "text-foreground/85",
                )}
              >
                <Icon
                  className={cn("size-[26px] transition-transform duration-300 group-active:scale-90", active && "stroke-[2.4]")}
                  aria-hidden
                />
                <span className="hidden xl:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <button
          type="button"
          onClick={openChat}
          className="mt-4 flex size-12 items-center justify-center gap-2 rounded-full bg-foreground font-semibold text-background shadow-lg shadow-black/10 transition-[transform,opacity] hover:opacity-90 active:scale-[0.97] xl:h-[52px] xl:w-full"
        >
          <MessageCircle className="size-5 xl:hidden" aria-hidden />
          <span className="sr-only xl:not-sr-only">Chat with {owner.shortName}</span>
        </button>
        <div className="mt-auto flex flex-col items-center gap-2 xl:flex-row xl:justify-between xl:px-1">
          <ThemeMenu />
          <Link
            href="/contact"
            className="hidden min-w-0 items-center gap-2.5 rounded-full p-2 pr-3 transition-colors hover:bg-surface-muted xl:flex"
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
              ST
            </span>
            <span className="min-w-0 text-left leading-tight">
              <span className="block truncate text-sm font-semibold">{owner.shortName}</span>
              <span className="block truncate text-xs text-muted">Built NEXORA</span>
            </span>
          </Link>
        </div>
      </header>

      <div className={cn("flex min-w-0 flex-1 justify-center gap-8", !immersive && "lg:pr-4")}>
        <main
          id="main"
          tabIndex={-1}
          className={cn(
            "min-h-dvh w-full min-w-0 overflow-x-clip outline-none",
            immersive ? "max-w-[640px]" : "max-w-[620px] border-border sm:border-x",
            "pb-20 sm:pb-0",
          )}
        >
          {children}
        </main>
        {!immersive && <aside className="hidden w-[340px] shrink-0 lg:block">{rail}</aside>}
      </div>

      {/* Mobile tab bar */}
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl sm:hidden"
      >
        <ul className="flex justify-around">
          {navItems
            .filter((item) => item.icon !== "bookmark")
            .map((item) => {
              const Icon = icons[item.icon];
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    aria-label={item.label}
                    className="flex h-14 w-14 items-center justify-center"
                  >
                    <Icon className={cn("size-6", active ? "stroke-[2.5]" : "text-muted")} aria-hidden />
                  </Link>
                </li>
              );
            })}
        </ul>
      </nav>
    </div>
  );
}

/** Sticky, frosted page header used at the top of each column page. */
export function PageHeader({
  title,
  subtitle,
  children,
  className,
}: {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-xl", className)}>
      <div className="flex h-[53px] items-center gap-3 px-4">
        <Link href="/" aria-label="NEXORA home" className="sm:hidden">
          <LogoMark className="size-7" />
        </Link>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-xl font-bold tracking-tight">{title}</h1>
          {subtitle ? <p className="truncate text-xs text-muted">{subtitle}</p> : null}
        </div>
        <div className="sm:hidden">
          <ThemeMenu />
        </div>
      </div>
      {children}
    </div>
  );
}
