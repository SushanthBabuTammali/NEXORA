import { LogoMark, navItems } from "@/components/brand";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-start md:justify-between lg:px-8">
        <div>
          <p className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[0.18em]">
            <LogoMark />
            NEXORA
          </p>
          <p className="mt-3 text-sm text-muted">Understand what&apos;s next.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#top" className="hover:text-foreground">
                Back to top
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <p className="mx-auto max-w-7xl px-4 pb-10 text-xs text-subtle sm:px-6 lg:px-8">
        Local preview. All stories, models, companies, and people shown are fictional sample
        content.
      </p>
    </footer>
  );
}
