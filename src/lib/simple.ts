import type { FeedItem } from "@/lib/feed-core";
import { topicsOf } from "@/lib/topics";

/**
 * Rule-based "explain it simply" layer. No AI model: it trims the publisher's own summary
 * to short sentences, swaps jargon for everyday words, and explains key terms.
 */

export type Term = { term: string; meaning: string; re: RegExp };

export const glossary: Term[] = [
  { term: "AI", meaning: "Artificial intelligence: computer programs that can learn from examples and do things that usually need human thinking.", re: /\bAI\b|artificial intelligence/ },
  { term: "Model", meaning: "The 'brain' of an AI. It learned patterns from lots of examples, like how you learn words by reading.", re: /\bmodels?\b/i },
  { term: "Chatbot", meaning: "An AI you can talk to by typing or speaking, and it answers back.", re: /chatbot|chatgpt|assistant/i },
  { term: "LLM", meaning: "Large language model: an AI that read huge amounts of text, so it can write and answer questions.", re: /\bLLMs?\b|large language model/i },
  { term: "Agent", meaning: "An AI that doesn't just answer; it can take steps to finish a job for you, like filling in a form.", re: /\bagents?\b|agentic/i },
  { term: "Open source", meaning: "Shared for free so anyone can look inside, use it and improve it.", re: /open[- ]?(source|weight)/i },
  { term: "Training", meaning: "Teaching an AI by showing it many, many examples until it spots the patterns.", re: /\btrain(ing|ed)?\b/i },
  { term: "Benchmark", meaning: "A test, like a school exam, that checks how well different AIs do the same task.", re: /benchmark/i },
  { term: "Reasoning", meaning: "When an AI works through a problem step by step instead of guessing straight away.", re: /reason(ing|s)?\b/i },
  { term: "Neural network", meaning: "A kind of computer program inspired by how brain cells connect and pass messages.", re: /neural net/i },
  { term: "Transformer", meaning: "The design used by most modern AIs. It's very good at noticing which words matter most in a sentence.", re: /transformer/i },
  { term: "GPU", meaning: "A powerful computer chip that can do lots of small sums at the same time, which AI needs.", re: /\bGPUs?\b|\bTPUs?\b/ },
  { term: "Data centre", meaning: "A giant building full of computers that run websites and AI.", re: /data ?cent(er|re)s?/i },
  { term: "API", meaning: "A doorway that lets one computer program ask another program for help.", re: /\bAPIs?\b/ },
  { term: "Multimodal", meaning: "An AI that understands more than words: pictures, sound and video too.", re: /multimodal/i },
  { term: "Dataset", meaning: "A big, organised collection of examples (text, pictures or numbers) used to teach an AI.", re: /datasets?/i },
  { term: "Robot", meaning: "A machine that can move and do physical jobs. AI helps it decide what to do.", re: /robot/i },
  { term: "Safety", meaning: "Making sure AI doesn't cause harm, tell lies or get used for bad things.", re: /safety|alignment/i },
  { term: "Privacy", meaning: "Keeping your personal information, like your name and messages, safe and secret.", re: /privacy/i },
  { term: "Transcription", meaning: "Turning spoken words into written text automatically.", re: /transcri/i },
  { term: "Startup", meaning: "A new, small company trying to grow quickly with a fresh idea.", re: /startup/i },
  { term: "Coding", meaning: "Writing instructions for a computer so it knows what to do.", re: /\bcod(e|ing)\b|programm/i },
  { term: "Cybersecurity", meaning: "Protecting computers and accounts from hackers.", re: /cyber|security|hack/i },
  { term: "Protein", meaning: "Tiny building blocks inside every living thing. Knowing their shapes helps make medicines.", re: /protein/i },
  { term: "Deepfake", meaning: "A fake video or picture made by AI that looks real. Always check where it came from!", re: /deepfake/i },
];

const plainWords: [RegExp, string][] = [
  [/\butili[sz](e|es|ed|ing)\b/gi, "use$1"],
  [/\bleverag(e|es|ed|ing)\b/gi, "us$1"],
  [/\benables?\b/gi, "lets"],
  [/\bapproximately\b/gi, "about"],
  [/\bcommence(s|d)?\b/gi, "start$1"],
  [/\bsubsequently\b/gi, "later"],
  [/\bin order to\b/gi, "to"],
  [/\bstate-of-the-art\b/gi, "best yet"],
  [/\bcutting-edge\b/gi, "newest"],
  [/\bfrontier\b/gi, "most advanced"],
  [/\binference\b/gi, "running the AI"],
  [/\bparameters\b/gi, "settings it learned"],
  [/\blatency\b/gi, "waiting time"],
  [/\bdeploy(ment|ed|s)?\b/gi, "put to use"],
  [/\bworkflows?\b/gi, "everyday tasks"],
  [/\benterprises?\b/gi, "big companies"],
  [/\bcapabilities\b/gi, "skills"],
  [/\bincentivi[sz]e\b/gi, "encourage"],
  [/\bfacilitate\b/gi, "help"],
  [/\bin addition\b/gi, "also"],
];

const boilerplate = [
  /The post .* appeared first on .*$/i,
  /\bRead more\b.*$/i,
  /\bContinue reading\b.*$/i,
  /\[…\]|\[\.\.\.\]/g,
  /https?:\/\/\S+/g,
];

function clean(text: string) {
  let out = text;
  for (const re of boilerplate) out = out.replace(re, "");
  return out.replace(/\s+/g, " ").trim();
}

function shorten(sentence: string, maxWords = 24) {
  const words = sentence.split(" ");
  if (words.length <= maxWords) return sentence;
  // Cut at a comma or "and" near the limit so it still reads naturally.
  const cut = words.slice(0, maxWords).join(" ");
  const soft = Math.max(cut.lastIndexOf(", "), cut.lastIndexOf(" and "), cut.lastIndexOf(" — "));
  return soft > 40 ? cut.slice(0, soft).replace(/[,;:\s]+$/, "") + "." : cut.replace(/[,;:\s]+$/, "") + "…";
}

function plain(text: string) {
  return plainWords.reduce((out, [re, word]) => out.replace(re, word), text);
}

const junk = /newsletter|sign up|inbox|subscribe|originally appeared|appeared first|click here|this week'?s episode|sponsored/i;

/** Two short, plain sentences that explain the story. */
export function simpleSummary(item: Pick<FeedItem, "title" | "summary" | "kind">) {
  const source = clean(item.summary);
  const sentences = source
    // Split at sentence ends, but not inside numbers like "5.5" or names like "Inc.".
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"“‘'(])/)
    .map((s) => s.trim())
    .filter((s) => s.split(" ").length >= 4 && !junk.test(s));
  // Drop a final fragment the feed cut off mid-sentence, if there is a complete one.
  const complete = sentences.filter((s) => !s.endsWith("…"));
  const pool = complete.length ? complete : sentences.map((s) => s.replace(/\s*\S*…$/, "."));
  const picked = pool.slice(0, 2).map((s) => shorten(plain(s)));
  if (!picked.length) {
    return item.kind === "video"
      ? `A short video about: ${plain(item.title)}.`
      : `This story is about: ${plain(item.title)}.`;
  }
  return picked.join(" ");
}

export function wordsToKnow(item: Pick<FeedItem, "title" | "summary">, max = 3) {
  const text = `${item.title} ${item.summary}`;
  return glossary.filter((t) => t.re.test(text) && t.term !== "AI").slice(0, max);
}

export function whyItMatters(item: Pick<FeedItem, "title" | "summary">) {
  return topicsOf(item)[0]?.why ?? "AI is changing how people learn, work and play, so it's good to understand what's new.";
}

