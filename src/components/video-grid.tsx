"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Dialog } from "radix-ui";
import { Play, X } from "lucide-react";
import { SourceAvatar } from "@/components/avatar";
import { CommentThread } from "@/components/comment-thread";
import { Actions } from "@/components/post-card";
import { FollowButton } from "@/components/right-rail";
import { YouTube } from "@/components/youtube";
import { sources, type FeedItem, type SourceId } from "@/lib/feed-core";
import { compact, engagement, timeAgo, youtubeThumb } from "@/lib/format";
import { cn } from "@/lib/utils";

export function VideoGrid({ videos, now }: { videos: FeedItem[]; now: number }) {
  const channels = useMemo(() => [...new Set(videos.map((v) => v.source))], [videos]);
  const [filter, setFilter] = useState<SourceId | "all">("all");
  const [open, setOpen] = useState<FeedItem | null>(null);
  const shown = filter === "all" ? videos : videos.filter((v) => v.source === filter);
  const [featured, ...rest] = shown;

  return (
    <>
      <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-border px-4 py-3" role="group" aria-label="Filter by channel">
        {(["all", ...channels] as const).map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className="shrink-0 rounded-full border border-border px-3.5 py-1.5 text-sm transition-colors hover:bg-surface-muted aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
          >
            {id === "all" ? "All" : sources[id].name}
          </button>
        ))}
      </div>

      {featured && (
        <section className="border-b border-border p-4" aria-label="Featured video">
          <YouTube videoId={featured.videoId!} title={featured.title} />
          <div className="mt-3 flex gap-3">
            <SourceAvatar id={featured.source} />
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-semibold leading-snug">{featured.title}</h2>
              <p className="text-sm text-muted" suppressHydrationWarning>
                {sources[featured.source].name} · {compact(engagement(featured.id, true).views)} views · {timeAgo(featured.published, now)}
              </p>
            </div>
            <FollowButton id={featured.source} className="self-start" />
          </div>
          <Actions item={featured} />
          <button type="button" onClick={() => setOpen(featured)} className="text-sm font-semibold text-accent hover:underline">
            Open comments
          </button>
        </section>
      )}

      <ul className="grid grid-cols-1 gap-x-4 gap-y-6 p-4 min-[480px]:grid-cols-2">
        {rest.map((video) => (
          <li key={video.id}>
            <button type="button" onClick={() => setOpen(video)} className="group w-full text-left">
              <span className="relative block aspect-video overflow-hidden rounded-xl bg-surface-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={youtubeThumb(video.videoId!)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/25">
                  <span className="flex size-12 scale-75 items-center justify-center rounded-full bg-white/25 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                    <Play className="ml-0.5 size-5 fill-white" aria-hidden />
                  </span>
                </span>
                {video.short && (
                  <span className="absolute left-2 top-2 rounded-md bg-black/60 px-1.5 py-0.5 text-[11px] font-semibold text-white">Short</span>
                )}
              </span>
              <span className="mt-2 flex gap-2.5">
                <SourceAvatar id={video.source} size={32} />
                <span className="min-w-0">
                  <span className="line-clamp-2 text-[15px] font-semibold leading-snug">{video.title}</span>
                  <span className="mt-0.5 block text-[13px] text-muted" suppressHydrationWarning>
                    {sources[video.source].name} · {compact(engagement(video.id, true).views)} views · {timeAgo(video.published, now)}
                  </span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog.Root open={!!open} onOpenChange={(value) => !value && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm data-[state=open]:animate-[fade-in_200ms_ease-out]" />
          <Dialog.Content
            className={cn(
              "fixed inset-x-0 bottom-0 top-0 z-[61] mx-auto flex max-w-[760px] flex-col overflow-hidden bg-background shadow-2xl sm:bottom-6 sm:top-6 sm:rounded-[28px] sm:border sm:border-border",
              "data-[state=open]:animate-[sheet-in_320ms_cubic-bezier(0.2,0.8,0.2,1)]",
            )}
          >
            {open && (
              <>
                <div className="flex items-center gap-3 border-b border-border px-4 py-2.5">
                  <Dialog.Title className="min-w-0 flex-1 truncate font-semibold">{open.title}</Dialog.Title>
                  <Dialog.Description className="sr-only">Video from {sources[open.source].name} with comments</Dialog.Description>
                  <Dialog.Close className="flex size-9 items-center justify-center rounded-full hover:bg-surface-muted" aria-label="Close video">
                    <X className="size-5" aria-hidden />
                  </Dialog.Close>
                </div>
                <div className="overflow-y-auto">
                  <div className="p-4 pb-0">
                    <YouTube videoId={open.videoId!} title={open.title} autoplay />
                    <div className="mt-3 flex items-center gap-3">
                      <SourceAvatar id={open.source} />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold">{sources[open.source].name}</p>
                        <Link href={`/post/${open.id}`} className="text-sm text-accent hover:underline">
                          Open as post
                        </Link>
                      </div>
                      <FollowButton id={open.source} />
                    </div>
                    <Actions item={open} />
                  </div>
                  <CommentThread item={open} />
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
