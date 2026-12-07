import type { FeedItem } from "@/lib/feed-core";
import { topics } from "@/lib/topics";

export function trendsFrom(items: FeedItem[], limit = 5) {
  return topics
    .map(({ id, label, category, re }) => ({
      id,
      topic: label,
      category,
      count: items.filter((item) => re.test(`${item.title} ${item.summary}`)).length,
    }))
    .filter((t) => t.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}
