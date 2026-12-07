/**
 * Saves the current live feed to src/lib/feed-snapshot.json.
 * The site falls back to this snapshot when the live feeds can't be reached.
 * Run: npm run snapshot
 */
import { writeFileSync } from "node:fs";
import { fetchAllFeeds } from "../src/lib/feed-core.ts";

const items = await fetchAllFeeds();
if (items.length < 20) {
  console.error(`Only ${items.length} items fetched; keeping the existing snapshot.`);
  process.exit(1);
}
const file = new URL("../src/lib/feed-snapshot.json", import.meta.url);
writeFileSync(file, JSON.stringify({ savedAt: new Date().toISOString(), items }, null, 1) + "\n");
const videos = items.filter((item) => item.kind === "video");
console.log(`Saved ${items.length} items (${videos.length} videos, ${videos.filter((v) => v.short).length} shorts).`);
