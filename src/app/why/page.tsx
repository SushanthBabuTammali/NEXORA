import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/app-shell";
import { Orb } from "@/components/orb";

export const metadata: Metadata = { title: "Why NEXORA" };

const fixes = [
  {
    problem: "Misinformation spreads faster than facts",
    fix: "Only real, named sources",
    detail:
      "Every post comes from a real news outlet, an AI lab or a known educator, and links to the original. No anonymous accounts, no bots, no rumours. Each post is labelled News outlet, Company news, Independent writer or Educator, so you know who is speaking.",
    emoji: "✅",
  },
  {
    problem: "Secret algorithms decide what you see",
    fix: "Recommendations you can read",
    detail:
      "Every story in your For you feed says why it's there, like \"Because you follow The Verge\". The ranking only uses your follows, your interests and how new a story is. Latest shows everything in time order with no ranking at all.",
    emoji: "🔍",
  },
  {
    problem: "Rage-bait and outrage get boosted",
    fix: "No engagement ranking",
    detail:
      "NEXORA never ranks by likes, replies or arguments, so angry posts don't get pushed to the top. Topics are mixed so one loud source can't take over your feed.",
    emoji: "🧘",
  },
  {
    problem: "Vanity numbers and popularity contests",
    fix: "No like, view or follower counts",
    detail: "You see what you liked or saved, not a scoreboard. Ideas are judged on what they say, not on how many people clapped.",
    emoji: "🫶",
  },
  {
    problem: "People share headlines without reading them",
    fix: "Read before you repost",
    detail: "If you try to repost a story you haven't opened, NEXORA gently asks if you'd like to read it first.",
    emoji: "📖",
  },
  {
    problem: "Toxic replies",
    fix: "A kindness nudge",
    detail:
      "If a reply looks hurtful, NEXORA asks you to think again before posting. Nothing is censored; it's a pause, like counting to ten.",
    emoji: "💬",
  },
  {
    problem: "News is full of jargon",
    fix: "Explained in simple words",
    detail:
      "Every story has an \"In simple words\" summary, a \"Why it matters\" note and \"Words to know\" explanations, so learners of any age, including kids, can follow along.",
    emoji: "✨",
  },
  {
    problem: "Endless scrolling designed to hook you",
    fix: "A feed that ends",
    detail: "When you've seen everything new, NEXORA tells you you're all caught up and suggests a break. No filler, no autoplay traps.",
    emoji: "🌙",
  },
  {
    problem: "Ads and data harvesting",
    fix: "No ads, no tracking",
    detail:
      "NEXORA has no ads and no tracking pixels. Your account stores only your name, interests, follows and saved posts, and only you can read them.",
    emoji: "🔒",
  },
];

export default function WhyPage() {
  return (
    <>
      <PageHeader title="Why NEXORA" subtitle="A calmer, more honest way to follow AI" />
      <section className="relative overflow-hidden border-b border-border px-6 pb-8 pt-8 text-center">
        <div className="pointer-events-none mx-auto w-28">
          <Orb />
        </div>
        <h2 className="mx-auto mt-8 max-w-[20ch] text-balance text-[34px] font-semibold leading-[1.05] tracking-[-0.035em]">
          Social media, minus the bits that make it worse.
        </h2>
        <p className="mx-auto mt-3 max-w-[46ch] text-pretty text-[17px] leading-relaxed text-muted">
          NEXORA keeps what&apos;s good about a fast social feed (real-time news, short videos, conversation) and fixes the
          problems people complain about on Twitter/X.
        </p>
      </section>

      <ol className="divide-y divide-border">
        {fixes.map((f, i) => (
          <li key={f.fix} className="flex gap-4 px-5 py-5">
            <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-xl">
              {f.emoji}
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted">
                Problem {i + 1}: {f.problem}
              </p>
              <h3 className="mt-0.5 text-lg font-semibold tracking-tight">{f.fix}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-foreground/85">{f.detail}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="border-t border-border px-6 py-8 text-center">
        <Link href="/login" className="inline-flex rounded-full bg-foreground px-6 py-3 font-semibold text-background">
          Create your free profile
        </Link>
      </div>
    </>
  );
}
