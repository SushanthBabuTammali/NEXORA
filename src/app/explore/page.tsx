import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SourceAvatar, Verified } from "@/components/avatar";
import { CompaniesPreview } from "@/components/companies-preview";
import { ModelsPreview } from "@/components/models-preview";
import { PostCard } from "@/components/post-card";
import { FollowButton, SearchBox } from "@/components/right-rail";
import { SampleBadge } from "@/components/section";
import { sources, type SourceId } from "@/lib/feed-core";
import { getFeed } from "@/lib/feed";
import { trendsFrom } from "@/lib/trends";
import { topicById } from "@/lib/topics";

export const metadata: Metadata = { title: "Explore" };

type Props = { searchParams: Promise<{ q?: string; topic?: string }> };

export default function ExplorePage({ searchParams }: Props) {
  return (
    <Suspense fallback={<p className="px-4 py-10 text-center text-muted">Loading…</p>}>
      <Explore searchParams={searchParams} />
    </Suspense>
  );
}

async function Explore({ searchParams }: Props) {
  const params = await searchParams;
  const topic = params.topic ? topicById[params.topic] : undefined;
  const q = topic ? topic.label : (params.q ?? "").trim();
  const { items, updated } = await getFeed();
  const now = new Date(updated).getTime();
  const terms = topic ? [] : q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = topic
    ? items.filter((item) => topic.re.test(`${item.title} ${item.summary}`))
    : terms.length
    ? items.filter((item) => {
        const text = `${item.title} ${item.summary} ${sources[item.source].name}`.toLowerCase();
        return terms.every((term) => text.includes(term));
      })
    : [];
  const people = (Object.keys(sources) as SourceId[]).filter(
    (id) => !terms.length || terms.some((t) => `${sources[id].name} ${sources[id].handle}`.toLowerCase().includes(t)),
  );

  return (
    <>
      <div className="sticky top-0 z-30 border-b border-border bg-background/80 px-4 py-2 backdrop-blur-xl">
        <h1 className="sr-only">Explore</h1>
        <SearchBox initial={q} autoFocus={!q} />
      </div>

      {q ? (
        <section aria-label={`Results for ${q}`}>
          <p className="border-b border-border px-4 py-3 text-sm text-muted" role="status">
            {results.length} {results.length === 1 ? "result" : "results"} for <span className="font-semibold text-foreground">“{q}”</span>
          </p>
          {results.length ? (
            results.slice(0, 40).map((item) => <PostCard key={item.id} item={item} now={now} />)
          ) : (
            <div className="px-8 py-14 text-center">
              <p className="text-xl font-bold">No results for “{q}”</p>
              <p className="mt-1 text-muted">Try a model, a lab, or a topic like “agents” or “video”.</p>
            </div>
          )}
        </section>
      ) : (
        <section aria-labelledby="trending-title" className="border-b border-border">
          <h2 id="trending-title" className="px-4 pb-1 pt-4 text-xl font-bold">
            Trending in AI
          </h2>
          <ol>
            {trendsFrom(items, 10).map((trend, i) => (
              <li key={trend.topic}>
                <Link
                  href={`/explore?topic=${trend.id}`}
                  className="block px-4 py-3 transition-colors hover:bg-foreground/[0.03]"
                >
                  <span className="block text-[13px] text-muted">
                    {i + 1} · {trend.category} · Trending
                  </span>
                  <span className="block font-bold">{trend.topic}</span>
                  <span className="block text-[13px] text-muted">{trend.count} posts</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section aria-labelledby="sources-title" className="border-b border-border">
        <h2 id="sources-title" className="px-4 pb-1 pt-4 text-xl font-bold">
          {q ? "Sources" : "Sources on NEXORA"}
        </h2>
        <ul>
          {people.map((id) => (
            <li key={id} className="flex items-start gap-3 px-4 py-3">
              <SourceAvatar id={id} />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 font-bold">
                  {sources[id].name} <Verified />
                </p>
                <p className="text-sm text-muted">@{sources[id].handle}</p>
                <p className="mt-1 text-[15px]">{sources[id].bio}</p>
              </div>
              <FollowButton id={id} />
            </li>
          ))}
        </ul>
      </section>

      {!q && (
        <>
          <section aria-labelledby="models-title" className="border-b border-border px-4 py-6">
            <div className="flex items-center justify-between gap-2">
              <h2 id="models-title" className="text-xl font-bold">
                Models, side by side
              </h2>
              <SampleBadge />
            </div>
            <div className="mt-4">
              <ModelsPreview />
            </div>
          </section>
          <section aria-labelledby="companies-title" className="px-4 py-6">
            <div className="flex items-center justify-between gap-2">
              <h2 id="companies-title" className="text-xl font-bold">
                The companies behind the models
              </h2>
              <SampleBadge />
            </div>
            <div className="mt-4">
              <CompaniesPreview />
            </div>
          </section>
        </>
      )}
    </>
  );
}
