/**
 * SAMPLE CONTENT for the Milestone 1 local preview.
 *
 * Every story, model, company, person, and source below is fictional and exists
 * only to show the layout. The shapes mirror what the future API will return, so
 * swapping this module for real data should not change the components.
 */

export const SAMPLE_DATE_LABEL = "Saturday, 21 November 2026";

export type Source = { name: string; url: string };

export type Story = {
  id: string;
  category: string;
  title: string;
  dek: string;
  whyItMatters: string;
  keyPoints: string[];
  sources: Source[];
  readMinutes: number;
  publishedLabel: string;
  art: string; // CSS background for the poster art
};

const SAMPLE_SOURCE = "https://example.com/sample-source";

export const stories: Story[] = [
  {
    id: "open-weights-reasoning",
    category: "Research",
    title: "Open-weight models close the reasoning gap faster than expected",
    dek: "A new wave of freely available models now matches last year's frontier on multi-step maths and code, at a fraction of the compute.",
    whyItMatters:
      "When strong reasoning is free to download, companies can run capable assistants on their own hardware. That changes cost, privacy, and who gets to build.",
    keyPoints: [
      "Benchmarks on multi-step problems improved by roughly a third in six months.",
      "Smaller distilled versions run on a single workstation GPU.",
      "Evaluation methods are still catching up, so treat headline scores with care.",
    ],
    sources: [
      { name: "Sample Research Journal", url: SAMPLE_SOURCE },
      { name: "Sample Lab Blog", url: SAMPLE_SOURCE },
      { name: "Sample Benchmark Tracker", url: SAMPLE_SOURCE },
    ],
    readMinutes: 6,
    publishedLabel: "2 hours ago",
    art: "radial-gradient(120% 90% at 20% 10%, #8b7bff 0%, transparent 55%), radial-gradient(90% 80% at 90% 90%, #22b8e6 0%, transparent 60%), linear-gradient(160deg, #1a1446, #0b0b1e)",
  },
  {
    id: "agents-in-the-workplace",
    category: "Industry",
    title: "AI agents move from demos to the back office",
    dek: "Finance and operations teams are quietly handing routine reconciliation work to supervised agents.",
    whyItMatters:
      "The first real adoption is in boring, well-defined tasks where mistakes are easy to check. That pattern tells us where agents will spread next.",
    keyPoints: [
      "Most deployments keep a human approval step before anything is final.",
      "Teams report time savings on routine work, not headcount cuts.",
      "Audit trails are becoming a buying requirement.",
    ],
    sources: [
      { name: "Sample Business Weekly", url: SAMPLE_SOURCE },
      { name: "Sample Analyst Note", url: SAMPLE_SOURCE },
    ],
    readMinutes: 4,
    publishedLabel: "5 hours ago",
    art: "radial-gradient(100% 80% at 80% 0%, #ffb37a 0%, transparent 55%), linear-gradient(200deg, #3a1d14, #120a08)",
  },
  {
    id: "on-device-ai",
    category: "Devices",
    title: "On-device assistants get good enough to stay offline",
    dek: "New phone chips run compact language models locally, so everyday requests never leave the device.",
    whyItMatters:
      "Local models mean faster answers and stronger privacy by default, and they make AI usable without a connection.",
    keyPoints: [
      "Compact models handle summaries, replies, and search on the phone.",
      "Harder requests still go to the cloud, with a visible hand-off.",
      "Battery impact is the main trade-off to watch.",
    ],
    sources: [
      { name: "Sample Hardware Review", url: SAMPLE_SOURCE },
      { name: "Sample Developer Docs", url: SAMPLE_SOURCE },
    ],
    readMinutes: 5,
    publishedLabel: "Yesterday",
    art: "radial-gradient(100% 90% at 10% 100%, #2ee6b6 0%, transparent 55%), linear-gradient(180deg, #0c2a2a, #061314)",
  },
  {
    id: "ai-policy-transparency",
    category: "Policy",
    title: "Regulators converge on model transparency reports",
    dek: "Several regions are drafting similar rules asking developers to publish how large models are tested.",
    whyItMatters:
      "Shared reporting rules make it easier to compare models and harder to hide known risks, without banning the technology.",
    keyPoints: [
      "Drafts focus on testing disclosures, not on restricting research.",
      "Smaller developers may get lighter requirements.",
      "Public comment periods open over the next few months.",
    ],
    sources: [
      { name: "Sample Policy Review", url: SAMPLE_SOURCE },
      { name: "Sample Government Brief", url: SAMPLE_SOURCE },
    ],
    readMinutes: 7,
    publishedLabel: "Yesterday",
    art: "radial-gradient(90% 80% at 85% 20%, #f27ab8 0%, transparent 55%), linear-gradient(180deg, #2a0f22, #10060d)",
  },
  {
    id: "video-generation-quality",
    category: "Creative",
    title: "Video generation learns to keep characters consistent",
    dek: "The latest models hold a character's face and clothing steady across a full minute of footage.",
    whyItMatters:
      "Consistency is what turns clips into stories. It also raises the stakes for labelling synthetic media clearly.",
    keyPoints: [
      "Minute-long scenes now keep the same character from shot to shot.",
      "Watermarking standards are being adopted unevenly.",
      "Production studios are testing it for storyboards first.",
    ],
    sources: [{ name: "Sample Media Journal", url: SAMPLE_SOURCE }],
    readMinutes: 3,
    publishedLabel: "2 days ago",
    art: "radial-gradient(100% 90% at 50% 0%, #ffd29e 0%, transparent 55%), radial-gradient(80% 70% at 0% 100%, #6d5dfc 0%, transparent 60%), linear-gradient(180deg, #1d1530, #0b0814)",
  },
];

export const briefing = [
  "Open-weight models are catching up on reasoning, which lowers the cost of running capable assistants yourself.",
  "Agents are being adopted first in checkable back-office work, with humans approving each step.",
  "Phones can now answer many requests offline, a quiet shift for privacy.",
];

export type Moment = {
  id: string;
  title: string;
  topic: string;
  seconds: number;
  art: string;
};

export const moments: Moment[] = [
  {
    id: "what-is-a-token",
    title: "What is a token, really?",
    topic: "Foundations",
    seconds: 45,
    art: "radial-gradient(120% 70% at 50% 0%, #8b7bff, transparent 60%), linear-gradient(180deg, #19133f, #07061a)",
  },
  {
    id: "context-windows",
    title: "Why context windows matter",
    topic: "Foundations",
    seconds: 72,
    art: "radial-gradient(120% 70% at 50% 100%, #22b8e6, transparent 60%), linear-gradient(180deg, #071c2a, #050b12)",
  },
  {
    id: "agents-explained",
    title: "Agents in 90 seconds",
    topic: "Agents",
    seconds: 90,
    art: "radial-gradient(120% 70% at 0% 30%, #ffb37a, transparent 60%), linear-gradient(180deg, #2a160d, #0f0806)",
  },
  {
    id: "open-vs-closed",
    title: "Open vs closed models",
    topic: "Industry",
    seconds: 64,
    art: "radial-gradient(120% 70% at 100% 20%, #f27ab8, transparent 60%), linear-gradient(180deg, #2a0d20, #0e050b)",
  },
  {
    id: "how-benchmarks-work",
    title: "How benchmarks can mislead",
    topic: "Research",
    seconds: 110,
    art: "radial-gradient(120% 70% at 50% 40%, #2ee6b6, transparent 60%), linear-gradient(180deg, #0a2420, #04100e)",
  },
  {
    id: "on-device",
    title: "AI that never leaves your phone",
    topic: "Devices",
    seconds: 38,
    art: "radial-gradient(120% 70% at 30% 80%, #ffd29e, transparent 60%), linear-gradient(180deg, #241a10, #0d0905)",
  },
];

export type Model = {
  id: string;
  name: string;
  maker: string;
  released: string;
  contextTokens: string;
  modalities: string[];
  access: "Open weights" | "API" | "On-device";
  summary: string;
  scores: { reasoning: number; speed: number; cost: number };
  history: { version: string; date: string; note: string }[];
};

export const models: Model[] = [
  {
    id: "aurora-3",
    name: "Aurora 3",
    maker: "Lumen Labs",
    released: "Oct 2026",
    contextTokens: "1M",
    modalities: ["Text", "Image", "Audio"],
    access: "API",
    summary: "A large general-purpose model tuned for long documents and careful reasoning.",
    scores: { reasoning: 92, speed: 61, cost: 48 },
    history: [
      { version: "Aurora 3", date: "Oct 2026", note: "Million-token context" },
      { version: "Aurora 2.5", date: "Apr 2026", note: "Audio input" },
      { version: "Aurora 2", date: "Sep 2025", note: "First multimodal release" },
    ],
  },
  {
    id: "helix-open-70",
    name: "Helix Open 70",
    maker: "Northwind AI",
    released: "Nov 2026",
    contextTokens: "256K",
    modalities: ["Text", "Code"],
    access: "Open weights",
    summary: "An open-weight model you can run yourself, strong at code and step-by-step maths.",
    scores: { reasoning: 86, speed: 74, cost: 88 },
    history: [
      { version: "Helix Open 70", date: "Nov 2026", note: "Reasoning-tuned" },
      { version: "Helix Open 34", date: "Jun 2026", note: "Smaller distilled model" },
    ],
  },
  {
    id: "kestrel-mini",
    name: "Kestrel Mini",
    maker: "Fieldstone",
    released: "Aug 2026",
    contextTokens: "64K",
    modalities: ["Text"],
    access: "On-device",
    summary: "A compact model built to answer everyday requests offline on phones and laptops.",
    scores: { reasoning: 64, speed: 95, cost: 97 },
    history: [
      { version: "Kestrel Mini", date: "Aug 2026", note: "Runs fully offline" },
      { version: "Kestrel Nano", date: "Jan 2026", note: "Keyboard suggestions" },
    ],
  },
];

export type Company = {
  id: string;
  name: string;
  focus: string;
  leader: { name: string; role: string };
  latest: string;
  timeline: { date: string; event: string }[];
};

export const companies: Company[] = [
  {
    id: "lumen-labs",
    name: "Lumen Labs",
    focus: "Frontier multimodal models",
    leader: { name: "Maya Okafor", role: "Chief executive" },
    latest: "Released Aurora 3 with a million-token context window.",
    timeline: [
      { date: "Oct 2026", event: "Aurora 3 launch" },
      { date: "Jul 2026", event: "Opened research office in Lisbon" },
      { date: "Apr 2026", event: "Aurora 2.5 adds audio" },
    ],
  },
  {
    id: "northwind-ai",
    name: "Northwind AI",
    focus: "Open-weight research",
    leader: { name: "Arjun Mehta", role: "Co-founder" },
    latest: "Published Helix Open 70 weights under a permissive licence.",
    timeline: [
      { date: "Nov 2026", event: "Helix Open 70 weights" },
      { date: "Jun 2026", event: "Helix Open 34 distilled model" },
      { date: "Feb 2026", event: "Series B announced" },
    ],
  },
  {
    id: "fieldstone",
    name: "Fieldstone",
    focus: "On-device AI",
    leader: { name: "Lena Park", role: "Chief executive" },
    latest: "Partnered with two phone makers to ship Kestrel Mini offline.",
    timeline: [
      { date: "Sep 2026", event: "Phone maker partnerships" },
      { date: "Aug 2026", event: "Kestrel Mini release" },
      { date: "Jan 2026", event: "Kestrel Nano for keyboards" },
    ],
  },
];

export const interests = [
  "Research",
  "Open models",
  "Agents",
  "Policy",
  "Devices",
  "Creative AI",
  "Safety",
  "Startups",
];
