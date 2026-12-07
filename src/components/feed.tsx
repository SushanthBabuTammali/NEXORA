"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { LazyMotion, domAnimation, m } from "motion/react";
import { ArrowRight, Sparkles, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/app-shell";
import { PersonAvatar } from "@/components/avatar";
import { Orb } from "@/components/orb";
import { PostCard } from "@/components/post-card";
import { openChat } from "@/components/chat-widget";
import type { FeedItem } from "@/lib/feed-core";
import { recommend, type Ranked } from "@/lib/recommend";
import { topics } from "@/lib/topics";
import { timeAgo } from "@/lib/format";
import { addPost, deletePost, setInterests, setSimpleMode, useSocial } from "@/lib/social-store";
import { owner } from "@/lib/site";
import { cn } from "@/lib/utils";

const tabs = ["For you", "Following", "Latest"] as const;
type Tab = (typeof tabs)[number];

const tabHelp: Record<Tab, string> = {
  "For you": "Ranked by what you follow, your interests and freshness. No ads, no outrage boosting.",
  Following: "Only sources you follow, newest first.",
  Latest: "Everything, newest first. No ranking at all.",
};

export function Feed({ items, now, live }: { items: FeedItem[]; now: number; live: boolean }) {
  const [tab, setTab] = useState<Tab>("For you");
  const social = useSocial();
  const [limit, setLimit] = useState(15);
  const sentinel = useRef<HTMLDivElement>(null);

  const list: Ranked[] = useMemo(() => {
    if (tab === "Latest") return items.map((item) => ({ item, reason: "" }));
    if (tab === "Following")
      return items.filter((item) => social.following.includes(item.source)).map((item) => ({ item, reason: "" }));
    return recommend(items, social, now);
  }, [tab, items, social, now]);

  useEffect(() => {
    const node = sentinel.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setLimit((n) => n + 10),
      { rootMargin: "800px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <PageHeader title="Home" className="pb-0" action={<SimpleSwitch />}>
        <div role="tablist" aria-label="Feed" className="flex">
          {tabs.map((name) => (
            <button
              key={name}
              role="tab"
              type="button"
              aria-selected={tab === name}
              onClick={() => {
                setTab(name);
                setLimit(15);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="relative flex-1 py-3.5 text-[15px] text-muted transition-colors hover:bg-foreground/[0.03] aria-selected:font-semibold aria-selected:text-foreground"
            >
              {name}
              {tab === name && (
                <LazyMotion features={domAnimation} strict>
                  <m.span
                    layoutId="tab-underline"
                    className="absolute bottom-0 left-1/2 h-1 w-14 -translate-x-1/2 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  />
                </LazyMotion>
              )}
            </button>
          ))}
        </div>
      </PageHeader>

      {tab === "For you" && <Hero live={live} count={items.length} sourceCount={new Set(items.map((i) => i.source)).size} />}
      {tab === "For you" && !social.onboarded && <InterestPicker />}
      <p className="border-b border-border px-4 py-2 text-[13px] text-muted">{tabHelp[tab]}</p>
      <Composer />
      <MyPosts />

      {list.length === 0 ? (
        <div className="px-8 py-16 text-center">
          <p className="text-xl font-bold">You aren&apos;t following anyone yet</p>
          <p className="mt-2 text-muted">Follow sources from Explore or the sidebar and their posts appear here.</p>
          <Link href="/explore" className="mt-5 inline-flex rounded-full bg-foreground px-5 py-2.5 font-semibold text-background">
            Find sources
          </Link>
        </div>
      ) : (
        <div role="tabpanel" aria-label={tab}>
          {list.slice(0, limit).map(({ item, reason }) => (
            <PostCard key={item.id} item={item} now={now} reason={reason || undefined} />
          ))}
        </div>
      )}
      <div ref={sentinel} />
      {limit >= list.length && list.length > 0 && (
        <div className="px-6 py-12 text-center">
          <p className="text-lg font-semibold">You&apos;re all caught up ✨</p>
          <p className="mt-1 text-sm text-muted">That&apos;s everything new. Time for a break? NEXORA never pads your feed to keep you scrolling.</p>
        </div>
      )}
    </>
  );
}

function SimpleSwitch() {
  const social = useSocial();
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
      <span className="hidden min-[400px]:inline">Simple words</span>
      <span className="relative inline-flex">
        <input
          type="checkbox"
          role="switch"
          checked={social.simpleMode}
          onChange={(e) => setSimpleMode(e.target.checked)}
          aria-label="Explain news in simple words"
          className="peer sr-only"
        />
        <span className="h-[26px] w-[44px] rounded-full bg-border-strong transition-colors peer-checked:bg-accent peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring" />
        <span className="absolute left-[3px] top-[3px] size-5 rounded-full bg-white shadow transition-transform duration-300 [transition-timing-function:cubic-bezier(0.2,0.8,0.2,1)] peer-checked:translate-x-[18px]" />
      </span>
    </label>
  );
}

export function InterestPicker({ onDone, embedded = false }: { onDone?: () => void; embedded?: boolean }) {
  const social = useSocial();
  const [picked, setPicked] = useState<string[]>(social.interests);
  return (
    <section
      aria-labelledby="interests-title"
      className={cn(!embedded && "border-b border-border bg-[radial-gradient(120%_100%_at_0%_0%,var(--accent-soft),transparent_70%)] px-4 py-5")}
    >
      <h2 id="interests-title" className="text-lg font-bold tracking-tight">
        {embedded ? "Your interests" : "What do you want to learn about?"}
      </h2>
      <p className="mt-0.5 text-sm text-muted">
        Pick a few. Your feed shows why each story is there, and you can change this any time.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {topics.map((t) => {
          const on = picked.includes(t.id);
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={on}
              onClick={() => setPicked(on ? picked.filter((x) => x !== t.id) : [...picked, t.id])}
              className="rounded-full border border-border bg-background px-3.5 py-1.5 text-sm transition-all active:scale-95 aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-foreground"
            >
              <span aria-hidden>{t.emoji}</span> {t.label}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={() => {
          setInterests(picked);
          onDone?.();
        }}
        className="mt-4 rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-background transition-transform active:scale-95"
      >
        {embedded ? "Save interests" : picked.length ? `Show my feed (${picked.length})` : "Skip for now"}
      </button>
    </section>
  );
}

function Hero({ live, count, sourceCount }: { live: boolean; count: number; sourceCount: number }) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-border px-6 pb-7 pt-8 [contain:paint] sm:px-8"
    >
      <div className="pointer-events-none absolute -right-16 -top-6 w-60 opacity-90 sm:-right-4 sm:w-64">
        <Orb />
      </div>
      <p className="rise relative inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted backdrop-blur">
        <span className={cn("size-2 rounded-full", live ? "animate-pulse bg-emerald-500" : "bg-amber-500")} />
        {live ? `Live · ${count} updates from ${sourceCount} sources` : `${count} recent updates`}
      </p>
      <h2
        id="hero-title"
        className="rise relative mt-4 max-w-[15ch] text-balance text-[34px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[44px]"
        style={{ "--rise-delay": "60ms" } as React.CSSProperties}
      >
        The future of AI. Beautifully understood.
      </h2>
      <p
        className="rise relative mt-3 max-w-[40ch] text-pretty text-[15px] leading-relaxed text-muted"
        style={{ "--rise-delay": "120ms" } as React.CSSProperties}
      >
        Real news from the labs, explainers from the best teachers on YouTube, and a community to talk it through.
      </p>
      <div className="rise relative mt-5 flex flex-wrap gap-2" style={{ "--rise-delay": "180ms" } as React.CSSProperties}>
        <Link
          href="/reels"
          className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition-transform active:scale-95"
        >
          Watch reels <ArrowRight className="size-4" aria-hidden />
        </Link>
        <button
          type="button"
          onClick={openChat}
          className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-background/60 px-4 py-2 text-sm font-semibold backdrop-blur transition-transform active:scale-95"
        >
          Chat with {owner.shortName}
        </button>
      </div>
    </section>
  );
}

function Composer() {
  const social = useSocial();
  const [text, setText] = useState("");
  const max = 280;
  const left = max - text.length;
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!text.trim() || left < 0) return;
        addPost(text.trim());
        setText("");
      }}
      className="flex gap-3 border-b border-border px-4 py-3"
    >
      <PersonAvatar name={social.displayName || "You"} hue={262} size={40} />
      <div className="min-w-0 flex-1">
        <label htmlFor="composer" className="sr-only">
          Share a thought about AI
        </label>
        <textarea
          id="composer"
          rows={2}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What's happening in AI?"
          className="w-full resize-none bg-transparent pt-2 text-xl outline-none placeholder:text-subtle"
        />
        <div className="flex items-center justify-between border-t border-border pt-2">
          <span className="inline-flex items-center gap-1.5 text-xs text-muted">
            <Sparkles className="size-3.5 text-accent" aria-hidden /> Posts stay in this browser
          </span>
          <div className="flex items-center gap-3">
            {text && (
              <span className={cn("text-xs tabular-nums", left < 20 ? "text-pink-600" : "text-muted")}>{left}</span>
            )}
            <button
              type="submit"
              disabled={!text.trim() || left < 0}
              className="rounded-full bg-accent px-4 py-1.5 text-[15px] font-semibold text-accent-foreground transition-opacity disabled:opacity-40"
            >
              Post
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}

function MyPosts() {
  const social = useSocial();
  if (!social.posts.length) return null;
  return (
    <LazyMotion features={domAnimation} strict>
      {social.posts.map((post) => (
        <m.article
          key={post.id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="flex gap-3 border-b border-border px-4 py-3"
        >
          <PersonAvatar name={social.displayName || "You"} hue={262} size={40} />
          <div className="min-w-0 flex-1">
            <p className="text-[15px]">
              <span className="font-bold">{social.displayName || "You"}</span>{" "}
              <span className="text-muted">· {timeAgo(post.at)}</span>
            </p>
            <p className="mt-0.5 whitespace-pre-wrap break-words text-[15px] leading-5">{post.text}</p>
          </div>
          <button
            type="button"
            onClick={() => deletePost(post.id)}
            className="flex size-8 items-center justify-center self-start rounded-full text-muted hover:bg-pink-600/10 hover:text-pink-600"
            aria-label="Delete post"
          >
            <Trash2 className="size-4" aria-hidden />
          </button>
        </m.article>
      ))}
    </LazyMotion>
  );
}
