"use client";

import Link from "next/link";
import { Bookmark } from "lucide-react";
import { PostCard } from "@/components/post-card";
import type { FeedItem } from "@/lib/feed-core";
import { useSocial } from "@/lib/social-store";

export function BookmarkList({ items, now }: { items: FeedItem[]; now: number }) {
  const social = useSocial();
  const saved = items.filter((item) => social.bookmarked.includes(item.id));
  if (!saved.length) {
    return (
      <div className="mx-auto max-w-sm px-8 py-16 text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent-soft text-accent">
          <Bookmark className="size-6" aria-hidden />
        </span>
        <p className="mt-4 text-[28px] font-bold leading-tight tracking-tight">Save posts for later</p>
        <p className="mt-2 text-muted">Tap the bookmark on any post or video and it shows up here.</p>
        <Link href="/" className="mt-5 inline-flex rounded-full bg-foreground px-5 py-2.5 font-semibold text-background">
          Browse the feed
        </Link>
      </div>
    );
  }
  return saved.map((item) => <PostCard key={item.id} item={item} now={now} />);
}
