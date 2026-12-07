import type { Metadata } from "next";
import { Code2, MapPin } from "lucide-react";
import { PageHeader } from "@/components/app-shell";
import { ContactActions } from "@/components/contact-actions";
import { Orb } from "@/components/orb";
import { owner } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

const stack = ["Next.js 16 App Router", "TypeScript", "Tailwind CSS 4", "Radix UI", "Motion", "Playwright + axe"];

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" subtitle={owner.name} />

      <section className="relative overflow-hidden border-b border-border px-6 pb-8 pt-10 text-center">
        <div className="pointer-events-none absolute left-1/2 top-8 w-36 -translate-x-1/2">
          <Orb />
        </div>
        <div className="relative pt-44">
          <p className="text-sm font-medium text-accent">Let&apos;s talk</p>
          <h2 className="mx-auto mt-2 max-w-[18ch] text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em]">
            Hi, I&apos;m {owner.shortName}. I built NEXORA.
          </h2>
          <p className="mx-auto mt-3 max-w-[44ch] text-pretty text-[17px] leading-relaxed text-muted">
            I&apos;m a data and AI graduate (MSc Data Science) based in {owner.location}, looking for data analyst and AI roles in
            the UK. If you&apos;d like to know more about this project or my work, I&apos;d love to hear from you.
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted">
            <MapPin className="size-4" aria-hidden /> {owner.location}
          </p>
        </div>
      </section>

      <ContactActions />

      <section aria-labelledby="about-title" className="border-b border-border px-6 py-8">
        <h2 id="about-title" className="text-xl font-bold">
          About this project
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-foreground/85">
          NEXORA pulls live AI news from The Verge, MIT Technology Review, Ars Technica and WIRED, posts from AI lab blogs (OpenAI, Google DeepMind, Hugging Face, Simon Willison) and videos from
          their YouTube channels every 15 minutes, then presents them as one calm, social-style feed with reels, videos,
          comments, bookmarks and follows. If the feeds can&apos;t be reached, it falls back to a saved snapshot.
        </p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
          {stack.map((tech) => (
            <li key={tech} className="rounded-full border border-border px-3 py-1 text-sm">
              {tech}
            </li>
          ))}
        </ul>
        <a
          href={owner.repo}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-border-strong px-4 py-2 text-sm font-semibold transition-colors hover:bg-surface-muted"
        >
          <Code2 className="size-4" aria-hidden /> View the source on GitHub
        </a>
      </section>
    </>
  );
}
