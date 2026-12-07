import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SourceAvatar } from "@/components/avatar";
import { CommentThread } from "@/components/comment-thread";
import { Actions, SourceLine } from "@/components/post-card";
import { FollowButton } from "@/components/right-rail";
import { YouTube } from "@/components/youtube";
import { sources } from "@/lib/feed-core";
import { getFeed, getItem } from "@/lib/feed";
import { fullDate } from "@/lib/format";
import { OriginalLink } from "@/components/original-link";
import { glossary, simpleSummary, whyItMatters } from "@/lib/simple";
import { sourceKind } from "@/lib/feed-core";


type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const item = await getItem(id);
  if (!item) return { title: "Post not found", robots: { index: false } };
  const description = simpleSummary(item).slice(0, 200);
  const source = sources[item.source].name;
  return {
    title: item.title,
    description,
    alternates: { canonical: `/post/${item.id}` },
    openGraph: {
      type: "article",
      title: item.title,
      description,
      url: `/post/${item.id}`,
      publishedTime: item.published,
      authors: [source],
      siteName: "NEXORA",
    },
    twitter: { card: "summary_large_image", title: item.title, description },
  };
}

export async function generateStaticParams() {
  const { items } = await getFeed();
  return items.slice(0, 40).map((item) => ({ id: item.id }));
}

export default function PostPage({ params }: Props) {
  return (
    <>
      <div className="sticky top-0 z-30 flex h-[53px] items-center gap-6 border-b border-border bg-background/80 px-4 backdrop-blur-xl">
        <Link href="/" className="-ml-2 flex size-9 items-center justify-center rounded-full hover:bg-surface-muted" aria-label="Back to home">
          <ArrowLeft className="size-5" aria-hidden />
        </Link>
        <h1 className="text-xl font-bold">Post</h1>
      </div>
      <Suspense fallback={<PostSkeleton />}>
        <PostContent params={params} />
      </Suspense>
    </>
  );
}

function PostSkeleton() {
  return (
    <div className="animate-pulse space-y-3 px-4 pt-4" aria-label="Loading post">
      <div className="flex items-center gap-3">
        <div className="size-10 rounded-full bg-surface-muted" />
        <div className="h-4 w-40 rounded bg-surface-muted" />
      </div>
      <div className="h-6 w-4/5 rounded bg-surface-muted" />
      <div className="aspect-video rounded-2xl bg-surface-muted" />
    </div>
  );
}

async function PostContent({ params }: Props) {
  const item = await getItem((await params).id);
  if (!item) notFound();
  const source = sources[item.source];
  const terms = glossary.filter((t) => t.re.test(`${item.title} ${item.summary}`) && t.term !== "AI").slice(0, 5);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": item.videoId ? "VideoObject" : "NewsArticle",
    headline: item.title,
    name: item.title,
    description: simpleSummary(item),
    datePublished: item.published,
    uploadDate: item.videoId ? item.published : undefined,
    thumbnailUrl: item.videoId ? `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg` : undefined,
    image: item.image ? [item.image] : undefined,
    author: { "@type": "Organization", name: source.name, url: source.site },
    isBasedOn: item.url,
    publisher: { "@type": "Organization", name: "NEXORA" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <article className="px-4 pt-3">
        <div className="flex items-center gap-3">
          <SourceAvatar id={item.source} />
          <div className="min-w-0 flex-1 leading-tight">
            <SourceLine item={item} />
            <p className="text-[15px] text-muted">@{source.handle}</p>
          </div>
          <FollowButton id={item.source} />
        </div>

        <h2 className="mt-3 text-[23px] font-semibold leading-tight tracking-tight">{item.title}</h2>

        <section aria-labelledby="simple-title" className="mt-4 rounded-3xl bg-accent-soft/70 p-4">
          <h3 id="simple-title" className="text-xs font-semibold uppercase tracking-wide text-accent">
            ✨ In simple words
          </h3>
          <p className="mt-1.5 text-[17px] leading-7">{simpleSummary(item)}</p>
          <h3 className="mt-4 text-xs font-semibold uppercase tracking-wide text-accent">💡 Why it matters</h3>
          <p className="mt-1.5 text-[15px] leading-6">{whyItMatters(item)}</p>
          {terms.length ? (
            <>
              <h3 className="mt-4 text-xs font-semibold uppercase tracking-wide text-accent">📚 Words to know</h3>
              <dl className="mt-1.5 space-y-1.5 text-[15px] leading-6">
                {terms.map((t) => (
                  <div key={t.term}>
                    <dt className="inline font-semibold">{t.term}: </dt>
                    <dd className="inline">{t.meaning}</dd>
                  </div>
                ))}
              </dl>
            </>
          ) : null}
          <p className="mt-4 text-xs text-muted">
            Simplified automatically from {source.name}&apos;s own summary. {sourceKind[item.source].note} Read the original
            for the full story.
          </p>
        </section>

        {item.summary ? (
          <details className="mt-3 rounded-2xl border border-border px-4 py-2.5">
            <summary className="cursor-pointer text-sm font-semibold">Original summary from {source.name}</summary>
            <p className="mt-2 text-[15px] leading-relaxed text-foreground/85">{item.summary}</p>
          </details>
        ) : null}

        {item.videoId ? (
          <YouTube videoId={item.videoId} title={item.title} className="mt-4" vertical={item.short} />
        ) : null}

        <OriginalLink
          id={item.id}
          href={item.url}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background"
        >
          {item.videoId ? "Watch on YouTube" : `Read the full story on ${source.name}`} ↗
        </OriginalLink>

        <p className="mt-4 border-b border-border pb-3 text-[15px] text-muted">
          <time dateTime={item.published}>{fullDate(item.published)}</time>
        </p>
        <Actions item={item} size="lg" />
      </article>
      <div className="border-t border-border">
        <CommentThread item={item} />
      </div>
    </>
  );
}
