"use client";

import { markOpened } from "@/lib/social-store";

/** Link to the original story that remembers it was opened (for "read before you repost"). */
export function OriginalLink({ id, href, className, children }: { id: string; href: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" onClick={() => markOpened(id)} className={className}>
      {children}
    </a>
  );
}
