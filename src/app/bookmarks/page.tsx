import type { Metadata } from "next";
import { PageHeader } from "@/components/app-shell";
import { BookmarkList } from "@/components/bookmark-list";
import { getFeed } from "@/lib/feed";

export const metadata: Metadata = { title: "Bookmarks" };

export default async function BookmarksPage() {
  const { items, updated } = await getFeed();
  return (
    <>
      <PageHeader title="Bookmarks" subtitle="Saved in this browser" />
      <BookmarkList items={items} now={new Date(updated).getTime()} />
    </>
  );
}
