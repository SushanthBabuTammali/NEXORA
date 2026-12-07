"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m } from "motion/react";
import { ChevronDown, ChevronUp, Heart, MessageCircle, Share, Volume2, VolumeX, X } from "lucide-react";
import { SourceAvatar } from "@/components/avatar";
import { CommentThread } from "@/components/comment-thread";
import { FollowButton } from "@/components/right-rail";
import { countThread, sampleThread } from "@/lib/comments";
import { sources, type FeedItem } from "@/lib/feed-core";
import { compact, engagement, youtubeThumb } from "@/lib/format";
import { toggle, useSocial } from "@/lib/social-store";
import { cn } from "@/lib/utils";

/**
 * Full-height, snap-scrolling reels. Only the reel in view loads a player; the others are
 * still thumbnails, so scrolling stays smooth and only one video ever plays.
 */
export function ReelsViewer({ reels }: { reels: FeedItem[] }) {
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const [commentsFor, setCommentsFor] = useState<FeedItem | null>(null);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = container.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { root, threshold: 0.6 },
    );
    root.querySelectorAll("[data-index]").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [reels]);

  const go = (delta: number) => {
    const next = Math.min(reels.length - 1, Math.max(0, active + delta));
    container.current?.querySelector(`[data-index="${next}"]`)?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (commentsFor || (event.target as HTMLElement).closest("input,textarea")) return;
      if (event.key === "ArrowDown" || event.key === "j") {
        event.preventDefault();
        go(1);
      } else if (event.key === "ArrowUp" || event.key === "k") {
        event.preventDefault();
        go(-1);
      } else if (event.key === "m") setMuted((v) => !v);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="relative h-dvh bg-black sm:bg-transparent">
        <h1 className="sr-only">Reels</h1>

        <div
          ref={container}
          className="no-scrollbar h-dvh snap-y snap-mandatory overflow-y-scroll overscroll-contain"
          aria-label="Reels"
        >
          {reels.map((reel, index) => (
            <Reel
              key={reel.id}
              reel={reel}
              index={index}
              active={index === active}
              near={Math.abs(index - active) <= 1}
              muted={muted}
              onToggleMute={() => setMuted((v) => !v)}
              onComments={() => setCommentsFor(reel)}
            />
          ))}
        </div>

        <div className="absolute right-[-64px] top-1/2 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={active === 0}
            className="flex size-12 items-center justify-center rounded-full bg-surface-muted transition-opacity disabled:opacity-30"
            aria-label="Previous reel"
          >
            <ChevronUp className="size-6" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={active === reels.length - 1}
            className="flex size-12 items-center justify-center rounded-full bg-surface-muted transition-opacity disabled:opacity-30"
            aria-label="Next reel"
          >
            <ChevronDown className="size-6" aria-hidden />
          </button>
        </div>

        <AnimatePresence>
          {commentsFor && (
            <>
              <m.div
                key="scrim"
                className="fixed inset-0 z-[55] bg-black/40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setCommentsFor(null)}
              />
              <m.div
                key="sheet"
                role="dialog"
                aria-label="Comments"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 380, damping: 38 }}
                className="fixed inset-x-0 bottom-0 z-[56] mx-auto flex max-h-[75dvh] max-w-[620px] flex-col rounded-t-[28px] border border-border bg-background shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <p className="font-bold">{countThread(sampleThread(commentsFor))} comments</p>
                  <button
                    type="button"
                    autoFocus
                    onClick={() => setCommentsFor(null)}
                    className="flex size-9 items-center justify-center rounded-full hover:bg-surface-muted"
                    aria-label="Close comments"
                  >
                    <X className="size-5" aria-hidden />
                  </button>
                </div>
                <div className="overflow-y-auto">
                  <CommentThread item={commentsFor} compactMode />
                </div>
              </m.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </LazyMotion>
  );
}

function Reel({
  reel,
  index,
  active,
  near,
  muted,
  onToggleMute,
  onComments,
}: {
  reel: FeedItem;
  index: number;
  active: boolean;
  near: boolean;
  muted: boolean;
  onToggleMute: () => void;
  onComments: () => void;
}) {
  const social = useSocial();
  const liked = social.liked.includes(reel.id);
  const stats = engagement(reel.id, true);
  const source = sources[reel.source];
  const [burst, setBurst] = useState(0);
  const comments = countThread(sampleThread(reel)) + social.comments.filter((c) => c.itemId === reel.id).length;

  return (
    <section
      data-index={index}
      aria-label={`Reel ${index + 1}: ${reel.title}`}
      className="relative flex h-dvh snap-start snap-always items-center justify-center sm:py-4"
    >
      <div
        className="relative h-full w-full overflow-hidden bg-black sm:aspect-[9/16] sm:h-full sm:w-auto sm:max-w-full sm:rounded-[28px] sm:shadow-2xl"
        onDoubleClick={() => {
          if (!liked) toggle("liked", reel.id);
          setBurst((n) => n + 1);
        }}
      >
        {near && !reel.short && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={youtubeThumb(reel.videoId!)}
            alt=""
            className="absolute inset-0 size-full scale-125 object-cover opacity-70 blur-2xl"
          />
        )}
        {active ? (
          <iframe
            key={`${reel.id}-${muted}`}
            className={cn(
              "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
              reel.short ? "size-full" : "aspect-video w-full",
            )}
            src={`https://www.youtube-nocookie.com/embed/${reel.videoId}?autoplay=1&mute=${muted ? 1 : 0}&playsinline=1&loop=1&playlist=${reel.videoId}&controls=0&rel=0&modestbranding=1`}
            title={reel.title}
            allow="autoplay; encrypted-media; picture-in-picture"
          />
        ) : near ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={youtubeThumb(reel.videoId!)}
            alt=""
            className={cn(
              "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 object-cover",
              reel.short ? "size-full" : "aspect-video w-full",
            )}
          />
        ) : null}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/75" />

        <AnimatePresence>
          {burst > 0 && (
            <m.span
              key={burst}
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: [0.3, 1.25, 1], opacity: [0, 1, 0] }}
              transition={{ duration: 0.8 }}
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <Heart className="size-28 fill-white text-white drop-shadow-2xl" aria-hidden />
            </m.span>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={onToggleMute}
          className="absolute right-3 top-14 flex size-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur sm:top-3"
          aria-label={muted ? "Unmute" : "Mute"}
        >
          {muted ? <VolumeX className="size-5" aria-hidden /> : <Volume2 className="size-5" aria-hidden />}
        </button>

        <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-4 pb-20 text-white sm:pb-5">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <SourceAvatar id={reel.source} size={34} className="ring-2 ring-white/70" />
              <span className="truncate font-semibold drop-shadow">{source.name}</span>
              <FollowButton
                id={reel.source}
                className="min-w-0 border-white/70 bg-white/15 px-3 py-1 text-xs text-white backdrop-blur hover:bg-white/25 hover:text-white"
              />
            </div>
            <p className="mt-2 line-clamp-2 text-[15px] font-medium leading-snug drop-shadow">{reel.title}</p>
            <Link href={`/post/${reel.id}`} className="mt-1 inline-block text-xs text-white/80 underline-offset-2 hover:underline">
              Open post · {source.name} on YouTube
            </Link>
          </div>
          <div className="flex flex-col items-center gap-4">
            <ReelAction
              label={liked ? "Unlike" : "Like"}
              pressed={liked}
              count={compact(stats.likes + (liked ? 1 : 0))}
              onClick={() => toggle("liked", reel.id)}
            >
              <Heart className={cn("size-7", liked && "fill-pink-500 text-pink-500")} aria-hidden />
            </ReelAction>
            <ReelAction label="Comments" count={String(comments)} onClick={onComments}>
              <MessageCircle className="size-7" aria-hidden />
            </ReelAction>
            <ReelAction
              label="Share"
              count="Share"
              onClick={async () => {
                const url = `${location.origin}/post/${reel.id}`;
                try {
                  if (navigator.share) await navigator.share({ title: reel.title, url });
                  else await navigator.clipboard.writeText(url);
                } catch {}
              }}
            >
              <Share className="size-7" aria-hidden />
            </ReelAction>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReelAction({
  label,
  count,
  pressed,
  onClick,
  children,
}: {
  label: string;
  count: string;
  pressed?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
      className="flex flex-col items-center gap-1 text-xs font-semibold drop-shadow transition-transform active:scale-90"
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-black/25 backdrop-blur">{children}</span>
      {count}
    </button>
  );
}
