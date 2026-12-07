import { Feed } from "@/components/feed";
import { getFeed } from "@/lib/feed";


export default async function Home() {
  const { items, live, updated } = await getFeed();
  return <Feed items={items} live={live} now={new Date(updated).getTime()} />;
}
