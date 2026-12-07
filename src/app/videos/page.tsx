import type { Metadata } from "next";
import { PageHeader } from "@/components/app-shell";
import { VideoGrid } from "@/components/video-grid";
import { getFeed } from "@/lib/feed";

export const metadata: Metadata = { title: "Videos" };

export default async function VideosPage() {
  const { items, updated } = await getFeed();
  const videos = items.filter((item) => item.kind === "video" && item.videoId && !item.short);
  return (
    <>
      <PageHeader title="Videos" subtitle="Explainers and launches from the labs and the best teachers on YouTube" />
      <VideoGrid videos={videos} now={new Date(updated).getTime()} />
    </>
  );
}
