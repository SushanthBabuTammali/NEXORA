import type { Metadata } from "next";
import { ReelsViewer } from "@/components/reels-viewer";
import { getFeed } from "@/lib/feed";

export const metadata: Metadata = { title: "Reels" };

export default async function ReelsPage() {
  const { items } = await getFeed();
  const videos = items.filter((item) => item.kind === "video" && item.videoId);
  // Vertical Shorts first, then the newest explainers.
  const reels = [...videos.filter((v) => v.short), ...videos.filter((v) => !v.short)].slice(0, 40);
  return <ReelsViewer reels={reels} />;
}
