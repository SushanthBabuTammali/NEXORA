"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m } from "motion/react";
import { BookOpen, Bookmark, Heart, Info, MessageCircle, Repeat2, Share, Sparkles } from "lucide-react";
import { SourceAvatar, Verified } from "@/components/avatar";
import { YouTube } from "@/components/youtube";
import { countThread, sampleThread } from "@/lib/comments";
import { sourceKind, sources, type FeedItem } from "@/lib/feed-core";
import { timeAgo } from "@/lib/format";
import { simpleSummary, wordsToKnow } from "@/lib/simple";
import { markOpened, toggle, useSocial } from "@/lib/social-store";
import { cn } from "@/lib/utils";

function hostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function SourceLine({ item, now }: { item: FeedItem; now?: number }) {
  const source = sources[item.source];
  const kind = sourceKind[item.source];
  return (
    <div className="flex min-w-0 items-center gap-1 text-[15px] leading-5">
      <span className="truncate font-bold">{source.name}</span>
      <Verified />
      <span
        className={cn(
          "shrink-0 rounded-full px-1.5 py-px text-[11px] font-medium",
          kind.label === "News outlet" && "bg-sky-500/10 text-sky-800 dark:text-sky-300",
          kind.label === "Company news" && "bg-amber-500/10 text-amber-800 dark:text-amber-300",
          kind.label === "Educator" && "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300",
          kind.label === "Independent writer" && "bg-violet-500/10 text-violet-800 dark:text-violet-300",
        )}
        title={kind.note}
      >
        {kind.label}
      </span>
      {now !== undefined ? (
        <>
          <span className="text-muted" aria-hidden>
            ·
          </span>
          <time dateTime={item.published} className="shrink-0 text-muted" suppressHydrationWarning>
            {timeAgo(item.published, now)}
          </time>
        </>
      ) : null}
    </div>
  );
}

/** "In simple words" box with tap-to-explain key terms. */
export function SimpleBox({ item, className }: { item: FeedItem; className?: string }) {
  const terms = wordsToKnow(item);
  const [open, setOpen] = useState<string | null>(null);
  const term = terms.find((t) => t.term === open);
  return (
    <div className={cn("rounded-2xl bg-accent-soft/70 px-3.5 py-3", className)}>
      <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
        <Sparkles className="size-3.5" aria-hidden /> In simple words
      </p>
      <p className="mt-1 text-[15px] leading-6 text-foreground">{simpleSummary(item)}</p>
      {terms.length ? (
        <div className="mt-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-muted">Words to know:</span>
            {terms.map((t) => (
              <button
                key={t.term}
                type="button"
                aria-expanded={open === t.term}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen(open === t.term ? null : t.term);
                }}
                className="rounded-full border border-accent/30 bg-background/60 px-2.5 py-0.5 text-xs font-medium text-accent transition-colors hover:bg-background aria-expanded:bg-accent aria-expanded:text-accent-foreground"
              >
                {t.term}
              </button>
            ))}
          </div>
          {term ? (
            <p className="mt-2 rounded-xl bg-background/70 px-3 py-2 text-sm leading-snug">
              <span className="font-semibold">{term.term}:</span> {term.meaning}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function PostCard({ item, now, reason }: { item: FeedItem; now: number; reason?: string }) {
  const router = useRouter();
  const social = useSocial();
  const source = sources[item.source];
  const href = `/post/${item.id}`;

  return (
    <article
      className="group/card relative cursor-pointer border-b border-border px-4 pb-2 pt-3 transition-colors hover:bg-foreground/[0.02]"
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("a,button,iframe")) return;
        if (window.getSelection()?.toString()) return;
        router.push(href);
      }}
    >
      {reason ? (
        <p className="mb-1 ml-[52px] flex items-center gap-1 text-[13px] text-muted">
          <Info className="size-3.5" aria-hidden />
          <span>
            <span className="sr-only">Why you&apos;re seeing this: </span>
            {reason}
          </span>
        </p>
      ) : null}
      <div className="flex gap-3">
        <SourceAvatar id={item.source} />
        <div className="min-w-0 flex-1">
          <SourceLine item={item} now={now} />
          <h2 className="mt-0.5 text-[15px] leading-5">
            <Link href={href} className="font-semibold hover:underline">
              {item.title}
            </Link>
          </h2>

          {social.simpleMode ? (
            <SimpleBox item={item} className="mt-2" />
          ) : item.summary && item.kind === "post" ? (
            <p className="mt-1 line-clamp-3 text-[15px] leading-5 text-foreground/85">{item.summary}</p>
          ) : null}

          {item.videoId ? (
            <YouTube videoId={item.videoId} title={item.title} className="mt-3" />
          ) : (
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              onClick={() => markOpened(item.id)}
              className="mt-3 flex overflow-hidden rounded-2xl border border-border transition-colors hover:bg-surface-muted"
            >
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt="" loading="lazy" className="aspect-square w-20 shrink-0 object-cover sm:w-28" />
              ) : (
                <span
                  aria-hidden
                  className="grain relative flex aspect-square w-20 shrink-0 items-center justify-center text-xl font-bold text-white/90 sm:w-28"
                  style={{ background: source.avatar }}
                >
                  {source.initials}
                </span>
              )}
              <span className="flex min-w-0 flex-col justify-center gap-0.5 px-3 py-2">
                <span className="truncate text-[13px] text-muted">{hostname(item.url)}</span>
                <span className="line-clamp-2 text-[15px] leading-5">{item.title}</span>
                <span className="inline-flex items-center gap-1 text-[13px] text-accent">
                  <BookOpen className="size-3.5" aria-hidden /> Read the full story
                </span>
              </span>
            </a>
          )}

          <Actions item={item} />
        </div>
      </div>
    </article>
  );
}

/**
 * Actions with no vanity numbers: you see what you did, not a popularity contest.
 * Reposting an article you haven't opened asks you to read it first.
 */
export function Actions({ item, size = "sm" }: { item: FeedItem; size?: "sm" | "lg" }) {
  const social = useSocial();
  const replies = countThread(sampleThread(item)) + social.comments.filter((c) => c.itemId === item.id).length;
  const liked = social.liked.includes(item.id);
  const reposted = social.reposted.includes(item.id);
  const saved = social.bookmarked.includes(item.id);
  const opened = social.opened.includes(item.id) || item.kind === "video";
  const [shared, setShared] = useState(false);
  const [readFirst, setReadFirst] = useState(false);

  async function share() {
    const url = `${location.origin}/post/${item.id}`;
    try {
      if (navigator.share) await navigator.share({ title: item.title, url });
      else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        setTimeout(() => setShared(false), 1500);
      }
    } catch {}
  }

  const icon = size === "lg" ? "size-[22px]" : "size-[18px]";

  return (
    <LazyMotion features={domAnimation} strict>
      <div className={cn("-ml-2 mt-1 flex items-center justify-between text-[13px] text-muted", size === "lg" && "py-1")}>
        <Link
          href={`/post/${item.id}#replies`}
          className="group flex items-center gap-1 rounded-full pr-2 transition-colors hover:text-accent"
          aria-label={`${replies} replies`}
        >
          <span className="flex size-9 items-center justify-center rounded-full group-hover:bg-accent/10">
            <MessageCircle className={icon} aria-hidden />
          </span>
          {replies}
        </Link>
        <ActionButton
          active={reposted}
          activeClass="text-emerald-500"
          hoverClass="hover:text-emerald-500"
          bgClass="group-hover:bg-emerald-500/10"
          onClick={() => {
            if (!reposted && !opened) setReadFirst(true);
            else toggle("reposted", item.id);
          }}
          label={reposted ? "Undo repost" : "Repost"}
        >
          <Repeat2 className={icon} aria-hidden />
        </ActionButton>
        <ActionButton
          active={liked}
          activeClass="text-pink-600"
          hoverClass="hover:text-pink-600"
          bgClass="group-hover:bg-pink-600/10"
          onClick={() => toggle("liked", item.id)}
          label={liked ? "Unlike" : "Like"}
        >
          <m.span
            key={String(liked)}
            initial={liked ? { scale: 0.4 } : false}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 600, damping: 14 }}
            className="flex"
          >
            <Heart className={cn(icon, liked && "fill-current")} aria-hidden />
          </m.span>
        </ActionButton>
        <ActionButton
          active={saved}
          activeClass="text-accent"
          hoverClass="hover:text-accent"
          bgClass="group-hover:bg-accent/10"
          onClick={() => toggle("bookmarked", item.id)}
          label={saved ? "Remove bookmark" : "Bookmark"}
        >
          <Bookmark className={cn(icon, saved && "fill-current")} aria-hidden />
        </ActionButton>
        <ActionButton
          active={shared}
          activeClass="text-accent"
          hoverClass="hover:text-accent"
          bgClass="group-hover:bg-accent/10"
          onClick={share}
          label={shared ? "Link copied" : "Share"}
        >
          <Share className={icon} aria-hidden />
        </ActionButton>
      </div>
      <AnimatePresence>
        {readFirst && (
          <m.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            role="alertdialog"
            aria-label="Read before you repost"
            className="overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 rounded-2xl border border-border bg-surface p-3">
              <p className="text-sm font-semibold">Read it before you share it?</p>
              <p className="mt-0.5 text-sm text-muted">
                You haven&apos;t opened this story yet. Headlines can leave out important details.
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  autoFocus
                  onClick={() => {
                    markOpened(item.id);
                    setReadFirst(false);
                  }}
                  className="rounded-full bg-foreground px-3.5 py-1.5 text-sm font-semibold text-background"
                >
                  Open the story
                </a>
                <button
                  type="button"
                  onClick={() => {
                    toggle("reposted", item.id);
                    setReadFirst(false);
                  }}
                  className="rounded-full border border-border-strong px-3.5 py-1.5 text-sm font-semibold"
                >
                  Repost anyway
                </button>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}

function ActionButton({
  active,
  activeClass,
  hoverClass,
  bgClass,
  onClick,
  label,
  children,
}: {
  active: boolean;
  activeClass: string;
  hoverClass: string;
  bgClass: string;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className={cn("group flex items-center gap-1 rounded-full pr-2 transition-colors", hoverClass, active && activeClass)}
    >
      <span className={cn("flex size-9 items-center justify-center rounded-full transition-colors", bgClass)}>{children}</span>
    </button>
  );
}
