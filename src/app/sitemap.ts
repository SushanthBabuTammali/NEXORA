import type { MetadataRoute } from "next";
import { getFeed } from "@/lib/feed";
import { siteUrl } from "@/lib/site";
import { topics } from "@/lib/topics";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { items, updated } = await getFeed();
  const now = new Date(updated);
  const pages: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: now, changeFrequency: "hourly", priority: 1 },
    { url: `${siteUrl}/explore`, lastModified: now, changeFrequency: "hourly", priority: 0.8 },
    { url: `${siteUrl}/videos`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: `${siteUrl}/reels`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: `${siteUrl}/why`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/contact`, changeFrequency: "monthly", priority: 0.4 },
  ];
  const topicPages: MetadataRoute.Sitemap = topics.map((t) => ({
    url: `${siteUrl}/explore?topic=${t.id}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.6,
  }));
  const stories: MetadataRoute.Sitemap = items.map((item) => ({
    url: `${siteUrl}/post/${item.id}`,
    lastModified: new Date(item.published),
    changeFrequency: "weekly",
    priority: 0.5,
  }));
  return [...pages, ...topicPages, ...stories];
}
