"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m } from "motion/react";
import { BarChart2, Bookmark, Heart, MessageCircle, Repeat2, Share } from "lucide-react";
import { SourceAvatar, Verified } from "@/components/avatar";
import { YouTube } from "@/components/youtube";
import { countThread, sampleThread } from "@/lib/comments";
import { sources, type FeedItem } from "@/lib/feed-core";
import { compact, engagement, timeAgo } from "@/lib/format";
import { toggle, useSocial } from "@/lib/social-store";
import { cn } from "@/lib/utils";

function hostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function PostCard({ item, now }: { item: FeedItem; now: number }) {
  const router = useRouter();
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
      <div className="flex gap-3">
        <SourceAvatar id={item.source} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1 text-[15px] leading-5">
            <span className="truncate font-bold">{source.name}</span>
            <Verified />
            <span className="truncate text-muted">@{source.handle}</span>
            <span className="text-muted" aria-hidden>
              ·
            </span>
            <time dateTime={item.published} className="shrink-0 text-muted" suppressHydrationWarning>
              {timeAgo(item.published, now)}
            </time>
          </div>
          <h2 className="mt-0.5 text-[15px] leading-5">
            <Link href={href} className="font-semibold hover:underline">
              {item.title}
            </Link>
          </h2>
          {item.summary && item.kind === "post" ? (
            <p className="mt-1 line-clamp-3 text-[15px] leading-5 text-foreground/85">{item.summary}</p>
          ) : null}

          {item.videoId ? (
            <YouTube videoId={item.videoId} title={item.title} className="mt-3" />
          ) : (
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex overflow-hidden rounded-2xl border border-border transition-colors hover:bg-surface-muted"
            >
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt="" loading="lazy" className="aspect-square w-24 shrink-0 object-cover sm:w-32" />
              ) : (
                <span
                  aria-hidden
                  className="grain relative flex aspect-square w-24 shrink-0 items-center justify-center text-2xl font-bold text-white/90 sm:w-32"
                  style={{ background: source.avatar }}
                >
                  {source.initials}
                </span>
              )}
              <span className="flex min-w-0 flex-col justify-center gap-0.5 px-3 py-2">
                <span className="truncate text-[13px] text-muted">{hostname(item.url)}</span>
                <span className="line-clamp-2 text-[15px] leading-5">{item.title}</span>
                <span className="text-[13px] text-accent">Read the original ↗</span>
              </span>
            </a>
          )}

          <Actions item={item} />
        </div>
      </div>
    </article>
  );
}

export function Actions({ item, size = "sm" }: { item: FeedItem; size?: "sm" | "lg" }) {
  const social = useSocial();
  const base = engagement(item.id, item.kind === "video");
  const replies = countThread(sampleThread(item)) + social.comments.filter((c) => c.itemId === item.id).length;
  const liked = social.liked.includes(item.id);
  const reposted = social.reposted.includes(item.id);
  const saved = social.bookmarked.includes(item.id);
  const [shared, setShared] = useState(false);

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
          onClick={() => toggle("reposted", item.id)}
          label={reposted ? "Undo repost" : "Repost"}
          count={base.reposts + (reposted ? 1 : 0)}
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
          count={base.likes + (liked ? 1 : 0)}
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
        <span className="hidden items-center gap-1 pr-2 sm:flex" aria-label={`${base.views} views`}>
          <span className="flex size-9 items-center justify-center">
            <BarChart2 className={icon} aria-hidden />
          </span>
          {compact(base.views)}
        </span>
        <div className="flex">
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
      </div>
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
  count,
  children,
}: {
  active: boolean;
  activeClass: string;
  hoverClass: string;
  bgClass: string;
  onClick: () => void;
  label: string;
  count?: number;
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
      {count !== undefined ? (
        <span className="relative overflow-hidden tabular-nums">
          <AnimatePresence mode="popLayout" initial={false}>
            <m.span
              key={count}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="block"
            >
              {compact(count)}
            </m.span>
          </AnimatePresence>
        </span>
      ) : null}
    </button>
  );
}
