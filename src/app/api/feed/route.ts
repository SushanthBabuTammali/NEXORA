import { getFeed } from "@/lib/feed";


/** JSON feed for future native apps: { items, live, updated }. */
export async function GET() {
  const feed = await getFeed();
  return Response.json(feed, {
    headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" },
  });
}
