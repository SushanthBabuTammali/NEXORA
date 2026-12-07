import { cacheLife } from "next/cache";
import { fetchAllFeeds, type FeedItem } from "@/lib/feed-core";
import snapshot from "@/lib/feed-snapshot.json";

export type Feed = { items: FeedItem[]; live: boolean; updated: string };

/** Live items, refreshed every 15 minutes; the saved snapshot fills in if the feeds are unreachable. */
export async function getFeed(): Promise<Feed> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 900, expire: 86400 });
  try {
    const items = await fetchAllFeeds();
    if (items.length >= 20) return { items, live: true, updated: new Date().toISOString() };
  } catch {
    // fall through to the snapshot
  }
  return { items: snapshot.items as FeedItem[], live: false, updated: snapshot.savedAt };
}

export async function getItem(id: string) {
  const { items } = await getFeed();
  return (
    items.find((item) => item.id === id) ??
    (snapshot.items as FeedItem[]).find((item) => item.id === id)
  );
}
