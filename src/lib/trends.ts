import type { FeedItem } from "@/lib/feed-core";

const topics: { topic: string; category: string; re: RegExp }[] = [
  { topic: "AI agents", category: "Technology", re: /agent|codex|operator/i },
  { topic: "Open models", category: "Open source", re: /open[- ]?(source|weight)|gpt-oss|gemma|hugging|smol/i },
  { topic: "Gemini", category: "Google DeepMind", re: /gemini/i },
  { topic: "GPT", category: "OpenAI", re: /\bgpt|chatgpt/i },
  { topic: "Claude", category: "Anthropic", re: /claude/i },
  { topic: "Reasoning", category: "Research", re: /reason|think|math/i },
  { topic: "Video & images", category: "Multimodal", re: /video|image|veo|sora|vision|genie|world model/i },
  { topic: "Speech & audio", category: "Multimodal", re: /speech|voice|audio|transcri|music/i },
  { topic: "Robotics", category: "Research", re: /robot/i },
  { topic: "AI for science", category: "Science", re: /science|protein|alphafold|weather|biolog|medic|health/i },
  { topic: "Safety", category: "Policy", re: /safety|alignment|secur|policy|govern/i },
  { topic: "Coding", category: "Developers", re: /code|coding|developer|sdk|\bapi\b/i },
];

export function trendsFrom(items: FeedItem[], limit = 5) {
  return topics
    .map(({ topic, category, re }) => ({
      topic,
      category,
      count: items.filter((item) => re.test(`${item.title} ${item.summary}`)).length,
    }))
    .filter((t) => t.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}
