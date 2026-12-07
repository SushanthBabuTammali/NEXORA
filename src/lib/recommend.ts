import { sources, type FeedItem, type SourceId } from "@/lib/feed-core";
import { topicById, topicsOf } from "@/lib/topics";

export type Ranked = { item: FeedItem; reason: string };

/**
 * Transparent recommendations. The score only uses what the person chose (follows and
 * interests) plus freshness: no engagement bait, no outrage signals. Every item carries
 * a plain-English reason, shown on the card.
 */
export function recommend(
  items: FeedItem[],
  prefs: { following: string[]; interests: string[] },
  now: number,
): Ranked[] {
  const scored = items.map((item) => {
    const ageHours = Math.max(0, (now - new Date(item.published).getTime()) / 3.6e6);
    const fresh = 3 * Math.exp(-ageHours / 36);
    const follows = prefs.following.includes(item.source);
    const matches = topicsOf(item).filter((t) => prefs.interests.includes(t.id));
    const score = fresh + (follows ? 3 : 0) + matches.length * 2.5;
    const name = sources[item.source].name;
    const reason = matches.length
      ? `Matches your interest: ${topicById[matches[0].id].label}`
      : follows
        ? `Because you follow ${name}`
        : ageHours < 12
          ? `New in the last 12 hours`
          : `A different view, from ${name}`;
    return { item, reason, score };
  });
  scored.sort((a, b) => b.score - a.score);

  // Keep the feed varied: no more than two in a row from the same source.
  const out: Ranked[] = [];
  const pending = [...scored];
  while (pending.length) {
    const last = out.slice(-2).map((r) => r.item.source);
    const blocked = last.length === 2 && last[0] === last[1] ? last[0] : undefined;
    const index = pending.findIndex((r) => r.item.source !== blocked);
    const [next] = pending.splice(index === -1 ? 0 : index, 1);
    out.push({ item: next.item, reason: next.reason });
  }
  return out;
}

/** Sources to suggest: ones not followed yet, best match to the person's interests first. */
export function suggestSources(items: FeedItem[], prefs: { following: string[]; interests: string[] }) {
  const ids = Object.keys(sources) as SourceId[];
  const fit = (id: SourceId) =>
    items.filter((i) => i.source === id && topicsOf(i).some((t) => prefs.interests.includes(t.id))).length;
  return ids
    .filter((id) => !prefs.following.includes(id))
    .sort((a, b) => fit(b) - fit(a))
    .slice(0, 5);
}
