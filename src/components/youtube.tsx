"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { youtubeThumb } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Shows the thumbnail first and loads the YouTube player only after a click. */
export function YouTube({
  videoId,
  title,
  autoplay = false,
  className,
  vertical = false,
}: {
  videoId: string;
  title: string;
  autoplay?: boolean;
  className?: string;
  vertical?: boolean;
}) {
  const [playing, setPlaying] = useState(autoplay);
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-black",
        vertical ? "aspect-[9/16]" : "aspect-video",
        className,
      )}
    >
      {playing ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            setPlaying(true);
          }}
          className="group absolute inset-0 size-full"
          aria-label={`Play video: ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={youtubeThumb(videoId)}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white shadow-2xl ring-1 ring-white/40 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-1 size-7 fill-white" aria-hidden />
          </span>
        </button>
      )}
    </div>
  );
}
