import type { FeedItem } from "@/lib/feed-core";

export type Topic = {
  id: string;
  label: string;
  emoji: string;
  category: string;
  re: RegExp;
  /** Kid-friendly "why it matters" line for stories on this topic. */
  why: string;
};

export const topics: Topic[] = [
  {
    id: "agents",
    label: "AI agents",
    emoji: "🤖",
    category: "Technology",
    re: /\bagent|codex|operator|computer use/i,
    why: "AI agents are programs that can do tasks on a computer for you, like booking or sorting files. Knowing what they can do, and where they make mistakes, helps people use them safely.",
  },
  {
    id: "models",
    label: "New AI models",
    emoji: "🧠",
    category: "Launches",
    re: /\bgpt|gemini|claude|llama|gemma|qwen|mistral|model (release|launch)|introduc|announc|launch/i,
    why: "New AI models are like new versions of a very smart helper. Each one can usually understand and do a bit more than the last.",
  },
  {
    id: "open",
    label: "Open-source AI",
    emoji: "🔓",
    category: "Open source",
    re: /open[- ]?(source|weight)|gpt-oss|hugging ?face|smol|dataset/i,
    why: "Open-source AI is shared for free, so students, schools and small companies can study it and build with it, not just big tech firms.",
  },
  {
    id: "research",
    label: "Reasoning & research",
    emoji: "🔬",
    category: "Research",
    re: /reason|think|paper|research|benchmark|eval|study|scaling/i,
    why: "Research is how scientists find out what AI can really do. Tests called benchmarks help everyone compare AI fairly.",
  },
  {
    id: "media",
    label: "Video & images",
    emoji: "🎬",
    category: "Multimodal",
    re: /video|image|veo|sora|vision|genie|world model|photo|\bart\b|draw/i,
    why: "AI that makes pictures and videos is getting very realistic, which is fun for creativity but means we should check where pictures come from.",
  },
  {
    id: "voice",
    label: "Speech & audio",
    emoji: "🎙️",
    category: "Multimodal",
    re: /speech|voice|audio|transcri|music|listen|podcast/i,
    why: "AI that understands speech can turn talking into text, which helps people who can't type easily and makes devices simpler to use.",
  },
  {
    id: "robots",
    label: "Robotics",
    emoji: "🦾",
    category: "Research",
    re: /robot|humanoid|self-driving|autonomous|drone/i,
    why: "Robots with AI brains could help in homes, hospitals and factories, but they need to be very safe around people.",
  },
  {
    id: "science",
    label: "AI for science & health",
    emoji: "🧬",
    category: "Science",
    re: /science|protein|alphafold|weather|climate|biolog|medic|health|doctor|drug|genom|math/i,
    why: "Scientists use AI to discover medicines, predict the weather and solve maths problems faster than before.",
  },
  {
    id: "safety",
    label: "Safety & rules",
    emoji: "🛡️",
    category: "Policy",
    re: /safety|alignment|secur|policy|govern|regulat|\blaws?\b|risk|privacy|copyright|trust/i,
    why: "As AI gets more powerful, governments and companies are writing rules so it stays safe, fair and honest.",
  },
  {
    id: "coding",
    label: "Coding with AI",
    emoji: "💻",
    category: "Developers",
    re: /code|coding|developer|programm|sdk|\bapi\b|software/i,
    why: "AI can now help people write computer programs, which means more people can build apps and websites.",
  },
  {
    id: "business",
    label: "AI at work & money",
    emoji: "💼",
    category: "Business",
    re: /business|enterprise|startup|funding|invest|billion|jobs?\b|\bwork(ers?|place|force)?\b|compan|customer|insurance|bank/i,
    why: "Companies are spending lots of money on AI and changing how people work, so it affects jobs and the economy.",
  },
  {
    id: "chips",
    label: "Chips & computers",
    emoji: "🔌",
    category: "Hardware",
    re: /gpu|chip|tpu|nvidia|compute|data ?cent|energy|power/i,
    why: "AI needs very powerful computer chips and lots of electricity. That's why chips and energy are a big part of AI news.",
  },
];

export const topicById = Object.fromEntries(topics.map((t) => [t.id, t])) as Record<string, Topic>;

export function topicsOf(item: Pick<FeedItem, "title" | "summary">) {
  const text = `${item.title} ${item.summary}`;
  return topics.filter((t) => t.re.test(text));
}
