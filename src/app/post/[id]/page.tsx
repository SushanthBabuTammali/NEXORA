import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SourceAvatar, Verified } from "@/components/avatar";
import { CommentThread } from "@/components/comment-thread";
import { Actions } from "@/components/post-card";
import { FollowButton } from "@/components/right-rail";
import { YouTube } from "@/components/youtube";
import { sources } from "@/lib/feed-core";
import { getFeed, getItem } from "@/lib/feed";
import { compact, engagement, fullDate } from "@/lib/format";


type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getItem((await params).id);
  return item ? { title: item.title, description: item.summary || undefined } : { title: "Post not found" };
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
  const stats = engagement(item.id, item.kind === "video");

  return (
    <>
      <article className="px-4 pt-3">
        <div className="flex items-center gap-3">
          <SourceAvatar id={item.source} />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="flex items-center gap-1 font-bold">
              {source.name} <Verified />
            </p>
            <p className="text-[15px] text-muted">@{source.handle}</p>
          </div>
          <FollowButton id={item.source} />
        </div>

        <h2 className="mt-3 text-[23px] font-semibold leading-tight tracking-tight">{item.title}</h2>
        {item.summary ? <p className="mt-2 text-[17px] leading-relaxed text-foreground/85">{item.summary}</p> : null}

        {item.videoId ? (
          <YouTube videoId={item.videoId} title={item.title} className="mt-4" vertical={item.short} />
        ) : null}

        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background"
        >
          {item.videoId ? "Watch on YouTube" : `Read on ${source.name}`} ↗
        </a>

        <p className="mt-4 border-b border-border pb-3 text-[15px] text-muted">
          <time dateTime={item.published}>{fullDate(item.published)}</time> ·{" "}
          <span className="font-semibold text-foreground">{compact(stats.views)}</span> views
        </p>
        <Actions item={item} size="lg" />
      </article>
      <div className="border-t border-border">
        <CommentThread item={item} />
      </div>
    </>
  );
}
