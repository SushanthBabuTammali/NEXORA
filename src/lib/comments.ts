import type { FeedItem } from "@/lib/feed-core";
import { seeded } from "@/lib/format";

/**
 * SAMPLE COMMUNITY COMMENTS (102 written comments, fictional people).
 * They show how discussion works on NEXORA. The UI labels them as sample comments.
 * Each post draws a stable set from the topic its title matches.
 */

type Author = { name: string; handle: string; hue: number };

export const people: Author[] = [
  { name: "Priya Raman", handle: "priyabuilds", hue: 330 },
  { name: "Tom Hartley", handle: "tomh_data", hue: 210 },
  { name: "Aisha Bello", handle: "aishaml", hue: 25 },
  { name: "Lukas Meyer", handle: "lukas_infra", hue: 160 },
  { name: "Hannah Okafor", handle: "hannahreads", hue: 280 },
  { name: "Ravi Kumar", handle: "ravik_dev", hue: 45 },
  { name: "Emma Lloyd", handle: "emmalloyd", hue: 190 },
  { name: "Daniel Cho", handle: "dcho_research", hue: 0 },
  { name: "Sofia Marques", handle: "sofiamarq", hue: 300 },
  { name: "Owen Price", handle: "owenpricecodes", hue: 120 },
  { name: "Meera Shah", handle: "meeradesigns", hue: 350 },
  { name: "Jamal Wright", handle: "jamalwrites", hue: 230 },
  { name: "Chloe Evans", handle: "chloe_ev", hue: 15 },
  { name: "Arjun Reddy", handle: "arjunr", hue: 95 },
  { name: "Nadia Haddad", handle: "nadia_h", hue: 265 },
  { name: "Ben Fletcher", handle: "benfletch", hue: 200 },
  { name: "Grace Kim", handle: "gracekim_ai", hue: 320 },
  { name: "Marcus Silva", handle: "marcussilva", hue: 140 },
  { name: "Ivy Thompson", handle: "ivyt", hue: 60 },
  { name: "Kwame Mensah", handle: "kwame_ml", hue: 180 },
  { name: "Lena Novak", handle: "lenanovak", hue: 250 },
  { name: "Sam Patel", handle: "sampatel", hue: 35 },
  { name: "Rhys Morgan", handle: "rhys_cymru", hue: 110 },
  { name: "Yuki Tanaka", handle: "yukit", hue: 340 },
];

type Topic =
  | "agents"
  | "models"
  | "open"
  | "research"
  | "science"
  | "video"
  | "learn"
  | "safety"
  | "dev"
  | "compute"
  | "general";

const keywords: [Topic, RegExp][] = [
  ["agents", /\bagent|codex|operator|automat|workflow|computer use|browse/i],
  ["safety", /safety|alignment|policy|risk|secur|govern|trust|responsib|interpretab/i],
  ["science", /alphafold|protein|biolog|science|weather|climate|math|physics|chemi|medic|health|genom|fusion/i],
  ["open", /open[- ]?(source|weight)|hugging|smol|dataset|gpt-oss|gemma|llama|qwen|mistral|hub\b/i],
  ["video", /video|veo|sora|image|vision|multimodal|audio|speech|voice|transcri|music|3d|world model|genie/i],
  ["compute", /gpu|chip|tpu|nvidia|compute|datacent|inference|latency|quantiz|efficien|cost|token/i],
  ["learn", /explain|neural network|transformer|attention|gradient|statquest|backprop|clearly|intro|how .* work|math/i],
  ["dev", /\bapi\b|sdk|code|coding|developer|llm\b|cli|tool|prompt|python|app\b|build/i],
  ["research", /paper|research|benchmark|reason|eval|study|train|reinforcement|scaling/i],
  ["models", /gpt|gemini|claude|model|release|launch|introduc|announc/i],
];

/** [topic, author index, text, reply-to (index within same topic list) ] */
type Seed = [number, string, number?];

const bank: Record<Topic, Seed[]> = {
  agents: [
    [0, "The interesting part isn't that the agent can do the task, it's that there's a clear approval step before anything gets committed. That's what makes it usable at work."],
    [3, "We trialled something similar for invoice matching. It handled 80% of the boring cases and flagged the weird ones, which is exactly what you want."],
    [11, "Honestly the audit log is the feature. If I can't see why it did something, I can't let it near production.", 1],
    [5, "Curious how it copes when a website changes its layout halfway through a task. That's where most of my browser automations die."],
    [16, "Agents that ask a clarifying question instead of guessing would already put them ahead of half the interns I've worked with 😅"],
    [9, "The cost per completed task is the number I want. Tokens per step means nothing to a finance team.", 3],
    [21, "Tried it on a messy spreadsheet clean-up last night. Saved me about an hour, but I still double-checked every formula."],
    [14, "Insurance is a smart first market: lots of documents, clear rules, and humans already review everything anyway."],
    [7, "Long-running agents need good memory more than they need a bigger model. Glad this is finally getting attention."],
    [22, "Does anyone know if this works with our own internal tools, or only the built-in ones?"],
  ],
  models: [
    [1, "The release notes are useful but I'd love a plain-English 'what changed for me' section at the top."],
    [8, "Ran my usual test prompts on it this morning. Noticeably better at following multi-step instructions."],
    [12, "Every launch claims a new state of the art. I'll wait for independent evals before getting excited.", 1],
    [19, "The context window jump matters more than the benchmark scores for my work. I can finally paste a whole report in."],
    [4, "Pricing is the real headline here. Cheaper per token changes what's worth automating."],
    [17, "Nice to see the model card published on day one this time."],
    [23, "Is it available in the UK straight away, or is this another US-first rollout?"],
    [2, "Tested it on some Welsh-language text and it's genuinely improved. Small thing, but it matters to me.", 6],
    [10, "Feels like the gap between the top three labs is shrinking every quarter."],
    [13, "Latency is way down too. For chat apps that's the thing users actually feel."],
    [6, "Would love a comparison table against last year's model on the same tasks."],
  ],
  open: [
    [3, "Open weights plus a permissive licence is a big deal for anyone in healthcare or government who can't send data to an API."],
    [9, "Running this on a single 24GB card locally. Quantised version is surprisingly good."],
    [19, "The dataset documentation is the underrated part. Knowing what went in makes it far easier to trust what comes out."],
    [5, "Hugging Face keeps shipping. The smol models are perfect for teaching because students can run them on laptops.", 2],
    [15, "Open models are about six months behind the frontier now, and the gap keeps closing."],
    [20, "Fine-tuned it on our support tickets over the weekend. Results were better than I expected for the size."],
    [0, "Love that they shared the training recipe and not just the weights."],
    [11, "Licences still confuse me. Can I use this commercially or not? A simple summary would help a lot.", 6],
    [22, "On-device models are going to matter a lot for privacy. Excited for this direction."],
  ],
  research: [
    [7, "Read the paper on the train. The ablations are thorough, which is rare for a launch post."],
    [4, "Benchmarks are saturating so fast. We need evals that look like real work, not exam questions."],
    [16, "The reasoning traces are fascinating. You can see it check its own maths before answering.", 1],
    [13, "Would love to see this replicated by an independent lab before we treat it as settled."],
    [1, "The scaling curve in figure 3 is the whole story. Still no plateau in sight."],
    [10, "Good to see negative results reported too. That's what makes research trustworthy."],
    [18, "Reinforcement learning is quietly doing a lot of the heavy lifting in these models now."],
    [23, "Is the code released? I'd like to try the method on a smaller dataset."],
    [8, "Clear write-up. I actually understood the method section on the first read for once."],
    [21, "Interesting that the gains are largest on long, multi-step tasks rather than short ones.", 2],
  ],
  science: [
    [2, "Protein structure work like this is going to save years of lab time. Incredible to watch it happen."],
    [14, "My friend in a biochem lab says they use these predictions daily now. Wild to think how new that is."],
    [7, "Weather forecasting with AI is one of the most practical, under-hyped applications around."],
    [19, "Science applications are what make me optimistic about this whole field.", 0],
    [12, "Would like to know how often the predictions turn out to be wrong in the lab."],
    [4, "The fact that they made it free for academic researchers is huge."],
    [20, "Maths results like these used to take whole careers. Now a model contributes to the proof. Strange times."],
    [10, "Great explanation of why this matters for drug discovery and not just in theory."],
    [17, "Healthcare uses still need careful validation, but this is a big step.", 4],
  ],
  video: [
    [10, "The motion consistency is finally there. Hands and faces don't melt halfway through any more."],
    [8, "As someone who edits video for a living: this won't replace editors, but storyboarding just got very fast."],
    [16, "Speech-to-text this accurate in noisy rooms is a game changer for accessibility."],
    [6, "Tried the live transcription demo in a café. It got almost every word, even with music on.", 2],
    [23, "Image understanding is underrated. I photograph whiteboards after meetings and get clean notes."],
    [3, "Watermarking AI video should be standard now. Glad to see it mentioned."],
    [11, "World models that you can actually walk around in. Gaming is going to look very different in five years."],
    [0, "The voice sounds natural, but I'd still want to know when I'm talking to an AI."],
    [18, "Multimodal is where it gets genuinely useful for everyday people, not just developers."],
  ],
  learn: [
    [4, "This is the explanation I wish I'd had during my MSc. The visuals make attention click instantly."],
    [9, "StatQuest got me through my statistics module. BAM! 🙌"],
    [13, "3Blue1Brown's animations of gradient descent are still the best intro anywhere."],
    [20, "Sharing this with my study group. Way clearer than our lecture slides.", 0],
    [1, "Watched it twice. Second time I actually followed the maths."],
    [17, "Short explainers like this are perfect between meetings. More please."],
    [5, "I recommend this channel to every junior analyst who asks how neural nets work."],
    [22, "Love how it starts from intuition before any equations show up.", 4],
    [14, "Would be great to have a follow-up on how transformers handle really long documents."],
    [7, "Best 15 minutes I've spent this week."],
  ],
  safety: [
    [12, "Glad to see safety testing published before the release instead of after."],
    [4, "Interpretability research is the bit that gives me hope. Understanding what's going on inside beats guessing."],
    [21, "Policy is moving slower than the models. That gap worries me more than anything technical."],
    [7, "Red-teaming results should be standard in every launch post.", 1],
    [15, "The UK AI Security Institute doing pre-deployment testing is a good model for other countries."],
    [0, "Responsible scaling only works if the thresholds are public and someone checks them."],
    [18, "Good balance in this post: honest about risks without being doom-y."],
    [9, "Security for agents is the next big problem. Prompt injection is still way too easy.", 3],
  ],
  dev: [
    [5, "The new SDK is clean. Got a working prototype in about twenty minutes."],
    [9, "Structured outputs that actually respect the schema every time. That's what I need in production."],
    [3, "Simon's posts are always the most practical write-ups of any new tool. Bookmarked."],
    [15, "Prompt caching cut our API bill noticeably. More people should know about it.", 0],
    [20, "CLI tools for LLMs are so underrated. Piping logs into a model is my favourite trick now."],
    [11, "I'd love better docs on rate limits. Always the first thing that bites in production."],
    [22, "Used this to build a small dashboard explainer for my portfolio. Recruiters loved it."],
    [1, "Tests written by the model still need a human read, but they catch edge cases I'd miss.", 4],
    [13, "Type-safe tool calling in TypeScript is so much nicer than parsing JSON strings by hand."],
  ],
  compute: [
    [3, "Inference cost dropping this fast changes the whole business case for AI features."],
    [19, "Data centre energy use is the conversation we need to be having more openly."],
    [7, "Quantisation tricks are getting so good that last year's high-end GPU is enough for most things."],
    [11, "Custom chips are going to matter a lot more than people think.", 1],
    [16, "Latency under a second makes voice assistants feel natural. That's the threshold that matters."],
    [21, "Cheaper tokens mean more people can experiment. That's good for everyone."],
    [5, "Would love to see the energy-per-query numbers next to the benchmark numbers."],
  ],
  general: [
    [2, "This is why I check NEXORA in the morning. Everything in one place without the noise."],
    [10, "Clear summary, thanks for sharing."],
    [13, "Saved for later. Need to read this properly this weekend."],
    [6, "Anyone else feel like a whole year of AI news now happens in a month?"],
    [23, "Good thread. The replies here are more useful than most of the internet."],
    [17, "Great find. Following for more like this."],
    [12, "Sharing this with my team for Monday's stand-up."],
    [8, "The pace of this field is unbelievable."],
    [19, "Nice to see sources linked properly. Makes it easy to check the details."],
    [0, "Thanks for the plain-English breakdown 🙏"],
  ],
};

export type Comment = {
  id: string;
  author: Author;
  text: string;
  likes: number;
  ago: string;
  replies: Comment[];
};

export const COMMENT_COUNT = Object.values(bank).reduce((n, list) => n + list.length, 0);

function topicFor(item: Pick<FeedItem, "title" | "summary">): Topic {
  const text = `${item.title} ${item.summary}`;
  return keywords.find(([, re]) => re.test(text))?.[0] ?? "general";
}

const agoLabels = ["2m", "8m", "14m", "31m", "1h", "2h", "3h", "5h", "9h", "1d"];

/** A stable thread of sample comments for one item, with replies nested. */
export function sampleThread(item: Pick<FeedItem, "id" | "title" | "summary">): Comment[] {
  const topic = topicFor(item);
  const pool = bank[topic];
  const count = Math.min(pool.length, 4 + Math.floor(seeded(item.id, 9) * 4));
  const start = Math.floor(seeded(item.id, 10) * pool.length);
  const picked = Array.from({ length: count }, (_, i) => (start + i) % pool.length);
  const general = bank.general[Math.floor(seeded(item.id, 11) * bank.general.length)];

  const make = (seed: Seed, key: string, n: number): Comment => ({
    id: `${item.id}-${key}`,
    author: people[seed[0] % people.length],
    text: seed[1],
    likes: Math.round(seeded(item.id, 20 + n) * 340),
    ago: agoLabels[Math.min(agoLabels.length - 1, n)],
    replies: [],
  });

  const top: Comment[] = [];
  const byIndex = new Map<number, Comment>();
  picked.forEach((index, n) => {
    const seed = pool[index];
    const comment = make(seed, `${topic}${index}`, n);
    byIndex.set(index, comment);
    const parent = seed[2] !== undefined ? byIndex.get(seed[2]) : undefined;
    if (parent) parent.replies.push(comment);
    else top.push(comment);
  });
  top.push(make(general, "g", picked.length));
  return top.sort((a, b) => b.likes - a.likes);
}

export function countThread(thread: Comment[]): number {
  return thread.reduce((n, c) => n + 1 + countThread(c.replies), 0);
}
