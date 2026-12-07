/**
 * Reads public AI news RSS feeds and YouTube channel feeds into one list.
 * Plain TypeScript with no Next.js imports, so scripts/snapshot-feed.ts can reuse it.
 */

export type SourceId =
  | "openai"
  | "deepmind"
  | "huggingface"
  | "simon"
  | "anthropic"
  | "3b1b"
  | "statquest"
  | "papers"
  | "verge"
  | "mittr"
  | "ars"
  | "wired";

export type FeedItem = {
  id: string;
  kind: "post" | "video";
  source: SourceId;
  title: string;
  summary: string;
  url: string;
  published: string;
  image?: string;
  videoId?: string;
  short?: boolean;
};

export type Source = {
  id: SourceId;
  name: string;
  handle: string;
  bio: string;
  /** CSS background for the avatar. */
  avatar: string;
  initials: string;
  site: string;
};

export const sources: Record<SourceId, Source> = {
  openai: {
    id: "openai",
    name: "OpenAI",
    handle: "openai",
    bio: "Research, model releases and product updates.",
    avatar: "linear-gradient(135deg,#10a37f,#0b6b55)",
    initials: "OA",
    site: "https://openai.com/news/",
  },
  deepmind: {
    id: "deepmind",
    name: "Google DeepMind",
    handle: "googledeepmind",
    bio: "Research at the intersection of AI, science and engineering.",
    avatar: "linear-gradient(135deg,#4285f4,#7b61ff)",
    initials: "GD",
    site: "https://deepmind.google/discover/blog/",
  },
  anthropic: {
    id: "anthropic",
    name: "Anthropic",
    handle: "anthropicai",
    bio: "AI safety research and the Claude family of models.",
    avatar: "linear-gradient(135deg,#d97757,#a8553a)",
    initials: "A",
    site: "https://www.anthropic.com/news",
  },
  huggingface: {
    id: "huggingface",
    name: "Hugging Face",
    handle: "huggingface",
    bio: "Open models, datasets and machine learning tools.",
    avatar: "linear-gradient(135deg,#ffd21e,#ff9d00)",
    initials: "HF",
    site: "https://huggingface.co/blog",
  },
  simon: {
    id: "simon",
    name: "Simon Willison",
    handle: "simonw",
    bio: "Independent writing on AI tools, experiments and software.",
    avatar: "linear-gradient(135deg,#3b82f6,#1e3a8a)",
    initials: "SW",
    site: "https://simonwillison.net/",
  },
  "3b1b": {
    id: "3b1b",
    name: "3Blue1Brown",
    handle: "3blue1brown",
    bio: "Visual explanations of mathematics and machine learning.",
    avatar: "linear-gradient(135deg,#1c6fa8,#0b2c4a)",
    initials: "3B",
    site: "https://www.youtube.com/@3blue1brown",
  },
  statquest: {
    id: "statquest",
    name: "StatQuest",
    handle: "statquest",
    bio: "Statistics and machine learning, clearly explained.",
    avatar: "linear-gradient(135deg,#22c55e,#0f766e)",
    initials: "SQ",
    site: "https://www.youtube.com/@statquest",
  },
  papers: {
    id: "papers",
    name: "Two Minute Papers",
    handle: "twominutepapers",
    bio: "Short explainers of new AI research papers.",
    avatar: "linear-gradient(135deg,#f43f5e,#9f1239)",
    initials: "2M",
    site: "https://www.youtube.com/@TwoMinutePapers",
  },
  verge: {
    id: "verge",
    name: "The Verge",
    handle: "verge",
    bio: "AI coverage from The Verge.",
    avatar: "linear-gradient(135deg,#5200ff,#e100ff)",
    initials: "TV",
    site: "https://www.theverge.com/ai-artificial-intelligence",
  },
  mittr: {
    id: "mittr",
    name: "MIT Technology Review",
    handle: "techreview",
    bio: "Reporting on artificial intelligence from MIT Technology Review.",
    avatar: "linear-gradient(135deg,#1f1f1f,#5a5a5a)",
    initials: "TR",
    site: "https://www.technologyreview.com/topic/artificial-intelligence/",
  },
  ars: {
    id: "ars",
    name: "Ars Technica",
    handle: "arstechnica",
    bio: "AI news and analysis from Ars Technica.",
    avatar: "linear-gradient(135deg,#ff4e00,#b33600)",
    initials: "AT",
    site: "https://arstechnica.com/ai/",
  },
  wired: {
    id: "wired",
    name: "WIRED",
    handle: "wired",
    bio: "WIRED's latest stories on AI.",
    avatar: "linear-gradient(135deg,#111,#3a3a3a)",
    initials: "W",
    site: "https://www.wired.com/tag/artificial-intelligence/",
  },
};

type FeedSource = { source: SourceId; url: string; video?: boolean };

const youtube = (source: SourceId, channel: string): FeedSource => ({
  source,
  url: `https://www.youtube.com/feeds/videos.xml?channel_id=${channel}`,
  video: true,
});

export const feedSources: FeedSource[] = [
  { source: "openai", url: "https://openai.com/news/rss.xml" },
  { source: "deepmind", url: "https://deepmind.google/blog/rss.xml" },
  { source: "huggingface", url: "https://huggingface.co/blog/feed.xml" },
  { source: "simon", url: "https://simonwillison.net/atom/everything/" },
  { source: "verge", url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml" },
  { source: "mittr", url: "https://www.technologyreview.com/topic/artificial-intelligence/feed" },
  { source: "ars", url: "https://arstechnica.com/ai/feed/" },
  { source: "wired", url: "https://www.wired.com/feed/tag/ai/latest/rss" },
  youtube("openai", "UCXZCJLdBC09xxGZ6gcdrc6A"),
  youtube("deepmind", "UCP7jMXSY2xbc3KCAE0MHQ-A"),
  youtube("anthropic", "UCrDwWp7EBBv4NwvScIpBDOA"),
  youtube("3b1b", "UCYO_jab_esuFRV4b17AJtAw"),
  youtube("statquest", "UCtYLUTtgS3k1Fg4y5tAhLbw"),
  youtube("papers", "UCbfYPyITQ-7l4upoX8nvctg"),
];

const PER_SOURCE = 12;

function field(entry: string, tag: string) {
  return entry.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, "i"))?.[1] ?? "";
}

const entities: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  "#39": "'",
  nbsp: " ",
};

function plain(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/<[^>]*>/g, " ")
    .replace(/&(amp|lt|gt|quot|apos|#39|nbsp);/g, (_, code: string) => entities[code] ?? "")
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/\s+/g, " ")
    .trim();
}

function https(value: string, base: string) {
  if (!value.trim()) return undefined;
  try {
    const url = new URL(plain(value), base);
    return url.protocol === "https:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

/** Short, stable, URL-safe id for a link (FNV-1a). */
export function shortId(value: string) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

export function parseFeed(xml: string, feed: FeedSource): FeedItem[] {
  const items = [...xml.matchAll(/<(item|entry)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/gi)];
  const parsed = items.slice(0, 40).flatMap(([, , item]): FeedItem[] => {
    const title = plain(field(item, "title"));
    const videoId = feed.video ? field(item, "yt:videoId").trim() : undefined;
    const alternate = item.match(/<link\b(?=[^>]*\brel=["']alternate["'])[^>]*\bhref=["']([^"']+)["']/i)?.[1];
    const anyHref = item.match(/<link\b[^>]*\bhref=["']([^"']+)["']/i)?.[1];
    const url = https(alternate || field(item, "link") || anyHref || "", feed.url);
    const date = new Date(
      field(item, "pubDate") || field(item, "published") || field(item, "updated") || field(item, "dc:date"),
    );
    if (!title || !url || Number.isNaN(date.valueOf())) return [];
    if (feed.video && !/^[\w-]{11}$/.test(videoId ?? "")) return [];
    const rawSummary = plain(
      field(item, "description") || field(item, "summary") || field(item, "media:description") || field(item, "content"),
    );
    const summary = rawSummary.length > 280 ? `${rawSummary.slice(0, 277).trimEnd()}…` : rawSummary;
    const image = item.match(/<media:(?:thumbnail|content)\b[^>]*\burl=["']([^"']+)["']/i)?.[1];
    return [
      {
        id: shortId(videoId || url),
        kind: feed.video ? "video" : "post",
        source: feed.source,
        title,
        summary,
        url,
        published: date.toISOString(),
        image: image ? https(image, feed.url) : undefined,
        videoId,
        short: feed.video ? url.includes("/shorts/") : undefined,
      },
    ];
  });
  return parsed
    .sort((a, b) => b.published.localeCompare(a.published))
    .slice(0, PER_SOURCE);
}

export async function fetchAllFeeds(init?: RequestInit) {
  const results = await Promise.allSettled(
    feedSources.map(async (feed) => {
      const response = await fetch(feed.url, {
        ...init,
        headers: { "User-Agent": "Mozilla/5.0 (compatible; NEXORA feed reader)" },
        signal: AbortSignal.timeout(6000),
      });
      if (!response.ok) throw new Error(`${feed.url} returned ${response.status}`);
      return parseFeed(await response.text(), feed);
    }),
  );
  const items = results.flatMap((result) => (result.status === "fulfilled" ? result.value : []));
  const seen = new Set<string>();
  return items
    .filter((item) => (seen.has(item.id) ? false : (seen.add(item.id), true)))
    .sort((a, b) => b.published.localeCompare(a.published));
}

/** Who is speaking, shown on every post so readers can weigh it. */
export const sourceKind: Record<SourceId, { label: string; note: string }> = {
  verge: { label: "News outlet", note: "Independent journalists reporting on AI." },
  mittr: { label: "News outlet", note: "Independent journalists reporting on AI." },
  ars: { label: "News outlet", note: "Independent journalists reporting on AI." },
  wired: { label: "News outlet", note: "Independent journalists reporting on AI." },
  openai: { label: "Company news", note: "A company talking about its own products. Useful, but not independent." },
  deepmind: { label: "Company news", note: "A company talking about its own products. Useful, but not independent." },
  anthropic: { label: "Company news", note: "A company talking about its own products. Useful, but not independent." },
  huggingface: { label: "Company news", note: "A company talking about its own products. Useful, but not independent." },
  simon: { label: "Independent writer", note: "A developer writing about hands-on experiments with AI tools." },
  "3b1b": { label: "Educator", note: "Teaching videos that explain how AI works." },
  statquest: { label: "Educator", note: "Teaching videos that explain how AI works." },
  papers: { label: "Educator", note: "Short videos explaining new research papers." },
};
