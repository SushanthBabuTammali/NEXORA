"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Mail, Search } from "lucide-react";
import { SourceAvatar, Verified } from "@/components/avatar";
import { openChat } from "@/components/chat-widget";
import { sources, type SourceId } from "@/lib/feed-core";
import { toggle, useSocial } from "@/lib/social-store";
import { owner } from "@/lib/site";
import { cn } from "@/lib/utils";

export type Trend = { id: string; topic: string; count: number; category: string };

export function SearchBox({ initial = "", autoFocus = false }: { initial?: string; autoFocus?: boolean }) {
  const router = useRouter();
  const [q, setQ] = useState(initial);
  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        router.push(`/explore?q=${encodeURIComponent(q.trim())}`);
      }}
      className="group flex h-11 items-center gap-3 rounded-full border border-transparent bg-surface-muted px-4 focus-within:border-accent focus-within:bg-background"
    >
      <Search className="size-[18px] text-muted group-focus-within:text-accent" aria-hidden />
      <label htmlFor={autoFocus ? "explore-search" : "rail-search"} className="sr-only">
        Search NEXORA
      </label>
      <input
        id={autoFocus ? "explore-search" : "rail-search"}
        type="search"
        value={q}
        autoFocus={autoFocus}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search AI news, videos, people"
        className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-subtle [&::-webkit-search-cancel-button]:hidden"
      />
    </form>
  );
}

export function FollowButton({ id, className }: { id: SourceId; className?: string }) {
  const social = useSocial();
  const following = social.following.includes(id);
  return (
    <button
      type="button"
      aria-pressed={following}
      onClick={(event) => {
        event.stopPropagation();
        toggle("following", id);
      }}
      className={cn(
        "group/follow min-w-[92px] rounded-full px-4 py-1.5 text-sm font-semibold transition-all active:scale-95",
        following
          ? "border border-border-strong bg-transparent text-foreground hover:border-pink-600/50 hover:bg-pink-600/10 hover:text-pink-600"
          : "bg-foreground text-background hover:opacity-90",
        className,
      )}
    >
      {following ? (
        <>
          <span className="group-hover/follow:hidden">Following</span>
          <span className="hidden group-hover/follow:inline">Unfollow</span>
        </>
      ) : (
        "Follow"
      )}
      <span className="sr-only"> {sources[id].name}</span>
    </button>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-border" aria-label={title}>
      <h2 className="px-4 pb-1 pt-3 text-xl font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

export function RightRail({ trends }: { trends: Trend[] }) {
  const social = useSocial();
  const all = Object.keys(sources) as SourceId[];
  const suggested = [...all.filter((id) => !social.following.includes(id)), ...all.filter((id) => social.following.includes(id))].slice(0, 5);
  return (
    <div className="sticky top-0 flex max-h-dvh flex-col gap-4 overflow-y-auto py-2 no-scrollbar [&>*]:shrink-0">
      <div className="sticky top-0 z-10 bg-background pb-1 pt-1">
        <SearchBox />
      </div>

      <section className="relative overflow-hidden rounded-2xl border border-border bg-[radial-gradient(120%_120%_at_100%_0%,var(--accent-soft),transparent_60%)] p-4">
        <p className="text-xs font-medium uppercase tracking-wider text-accent">Built by</p>
        <p className="mt-1 text-lg font-bold">{owner.name}</p>
        <p className="text-sm text-muted">
          {owner.role} · {owner.location}
        </p>
        <p className="mt-2 text-sm leading-snug">Open to data and AI roles in the UK. Questions about NEXORA? Say hi.</p>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={openChat}
            className="rounded-full bg-foreground px-4 py-1.5 text-sm font-semibold text-background transition-transform active:scale-95"
          >
            Chat with me
          </button>
          <a
            href={`mailto:${owner.email}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-border-strong px-3 py-1.5 text-sm font-semibold"
          >
            <Mail className="size-4" aria-hidden /> Email
          </a>
        </div>
      </section>

      <Card title="What's happening">
        <ul>
          {trends.map((trend) => (
            <li key={trend.topic}>
              <Link
                href={`/explore?topic=${trend.id}`}
                className="block px-4 py-2.5 transition-colors hover:bg-foreground/[0.03]"
              >
                <span className="block text-[13px] text-muted">{trend.category} · Trending</span>
                <span className="block font-bold">{trend.topic}</span>
                <span className="block text-[13px] text-muted">{trend.count} posts</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/explore" className="block px-4 py-3 text-[15px] text-accent hover:bg-foreground/[0.03]">
          Show more
        </Link>
      </Card>

      <Card title="Who to follow">
        <ul>
          {suggested.map((id) => (
            <li key={id} className="flex items-center gap-3 px-4 py-2.5">
              <SourceAvatar id={id} />
              <div className="min-w-0 flex-1 leading-tight">
                <p className="flex items-center gap-1 truncate font-bold">
                  {sources[id].name} <Verified />
                </p>
                <p className="truncate text-sm text-muted">@{sources[id].handle}</p>
              </div>
              <FollowButton id={id} />
            </li>
          ))}
        </ul>
      </Card>

      <footer className="px-4 pb-6 text-[13px] leading-relaxed text-muted">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-3">
          <Link href="/contact" className="hover:underline">
            Contact
          </Link>
          <a href={owner.repo} target="_blank" rel="noreferrer" className="hover:underline">
            Source on GitHub
          </a>
          <Link href="/explore" className="hover:underline">
            Models
          </Link>
        </nav>
        <p className="mt-1">
          News and videos link to their original publishers. Engagement counts and community comments are sample data.
        </p>
        <p className="mt-1">© 2026 NEXORA · Built by {owner.name}</p>
      </footer>
    </div>
  );
}
