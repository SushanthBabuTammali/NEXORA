import { shortId } from "@/lib/feed-core";

/** Seeded pseudo-random number in [0, 1) from a string, so sample counts stay stable. */
export function seeded(key: string, salt = 0) {
  let x = parseInt(shortId(`${key}:${salt}`), 36) || 1;
  x ^= x << 13;
  x ^= x >>> 17;
  x ^= x << 5;
  return ((x >>> 0) % 100000) / 100000;
}

/** Sample engagement for an item: deterministic, labelled as sample in the UI. */
export function engagement(id: string, video = false) {
  const scale = video ? 4 : 1;
  return {
    replies: Math.round(8 + seeded(id, 1) * 120),
    reposts: Math.round((20 + seeded(id, 2) * 600) * scale),
    likes: Math.round((150 + seeded(id, 3) * 4800) * scale),
    views: Math.round((4000 + seeded(id, 4) * 180000) * scale),
  };
}

export function compact(n: number) {
  return new Intl.NumberFormat("en-GB", { notation: "compact", maximumFractionDigits: 1 }).format(n);
}

export function timeAgo(iso: string, now = Date.now()) {
  const seconds = Math.max(0, (now - new Date(iso).getTime()) / 1000);
  if (seconds < 60) return "now";
  const minutes = seconds / 60;
  if (minutes < 60) return `${Math.floor(minutes)}m`;
  const hours = minutes / 60;
  if (hours < 24) return `${Math.floor(hours)}h`;
  const days = hours / 24;
  if (days < 7) return `${Math.floor(days)}d`;
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: days > 300 ? "numeric" : undefined,
  });
}

export function fullDate(iso: string) {
  return new Date(iso).toLocaleString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function youtubeThumb(videoId: string, quality: "hq" | "maxres" = "hq") {
  return `https://i.ytimg.com/vi/${videoId}/${quality}default.jpg`;
}
