"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, LogOut, Pencil } from "lucide-react";
import { PersonAvatar, SourceAvatar } from "@/components/avatar";
import { InterestPicker } from "@/components/feed";
import { PostCard } from "@/components/post-card";
import { FollowButton } from "@/components/right-rail";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAuth } from "@/lib/auth";
import { sources, type FeedItem, type SourceId } from "@/lib/feed-core";
import { recommend, suggestSources } from "@/lib/recommend";
import { setDisplayName, setSimpleMode, useSocial } from "@/lib/social-store";
import { topicById } from "@/lib/topics";

export function ProfileView({ items, now, welcome }: { items: FeedItem[]; now: number; welcome: boolean }) {
  const social = useSocial();
  const auth = useAuth();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(social.displayName);
  const [pickingInterests, setPickingInterests] = useState(welcome);

  const display = social.displayName || "Guest";
  const picks = recommend(items, social, now)
    .filter((r) => social.interests.length === 0 || r.reason.startsWith("Matches"))
    .slice(0, 5);
  const suggested = suggestSources(items, social).slice(0, 3);

  return (
    <>
      <div className="relative h-32 bg-[radial-gradient(120%_140%_at_10%_0%,var(--orb-a),transparent_60%),radial-gradient(100%_120%_at_90%_100%,var(--orb-c),transparent_60%),linear-gradient(135deg,var(--orb-b),var(--orb-a))] opacity-90" />
      <section className="border-b border-border px-4 pb-4">
        <div className="-mt-10 flex items-end justify-between">
          <PersonAvatar name={display} hue={262} size={84} className="ring-4 ring-background" />
          <div className="flex items-center gap-1 pb-1">
            <ThemeToggle />
            {auth.user ? (
              <button
                type="button"
                onClick={async () => {
                  await auth.signOut();
                  router.push("/");
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-strong px-3.5 py-1.5 text-sm font-semibold"
              >
                <LogOut className="size-4" aria-hidden /> Sign out
              </button>
            ) : (
              <Link href="/login" className="rounded-full bg-foreground px-4 py-1.5 text-sm font-semibold text-background">
                {auth.enabled ? "Sign in" : "Set up profile"}
              </Link>
            )}
          </div>
        </div>

        {editing ? (
          <form
            className="mt-3 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              setDisplayName(name.trim() || display);
              setEditing(false);
            }}
          >
            <label className="sr-only" htmlFor="profile-name">
              Display name
            </label>
            <input
              id="profile-name"
              autoFocus
              value={name}
              maxLength={40}
              onChange={(e) => setName(e.target.value)}
              className="min-w-0 flex-1 rounded-xl border border-border bg-surface px-3 py-2 text-lg font-bold outline-none focus:border-accent"
            />
            <button type="submit" className="rounded-full bg-accent px-3 text-accent-foreground" aria-label="Save name">
              <Check className="size-5" aria-hidden />
            </button>
          </form>
        ) : (
          <h1 className="mt-3 flex items-center gap-2 text-2xl font-bold tracking-tight">
            {display}
            <button
              type="button"
              onClick={() => {
                setName(social.displayName);
                setEditing(true);
              }}
              className="rounded-full p-1.5 text-muted hover:bg-surface-muted"
              aria-label="Edit name"
            >
              <Pencil className="size-4" aria-hidden />
            </button>
          </h1>
        )}
        <p className="text-sm text-muted">
          {auth.user ? auth.user.email : auth.enabled ? "Guest: sign in to keep this on every device" : "Profile saved in this browser"}
        </p>

        <dl className="mt-3 flex gap-5 text-sm">
          <div>
            <dt className="sr-only">Following</dt>
            <dd>
              <span className="font-bold">{social.following.length}</span> <span className="text-muted">following</span>
            </dd>
          </div>
          <div>
            <dt className="sr-only">Saved</dt>
            <dd>
              <Link href="/bookmarks" className="hover:underline">
                <span className="font-bold">{social.bookmarked.length}</span> <span className="text-muted">saved</span>
              </Link>
            </dd>
          </div>
          <div>
            <dt className="sr-only">Stories read</dt>
            <dd>
              <span className="font-bold">{social.opened.length}</span> <span className="text-muted">stories read</span>
            </dd>
          </div>
        </dl>
        <p className="mt-2 text-xs text-muted">No follower counts here, on purpose. NEXORA is for learning, not for keeping score.</p>
      </section>

      <section className="border-b border-border px-4 py-5">
        {pickingInterests ? (
          <InterestPicker embedded onDone={() => setPickingInterests(false)} />
        ) : (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold tracking-tight">Your interests</h2>
              <button type="button" onClick={() => setPickingInterests(true)} className="text-sm font-semibold text-accent">
                Edit
              </button>
            </div>
            <ul className="mt-2 flex flex-wrap gap-2">
              {social.interests.length ? (
                social.interests.map((id) =>
                  topicById[id] ? (
                    <li key={id} className="rounded-full bg-accent-soft px-3 py-1 text-sm text-accent">
                      {topicById[id].emoji} {topicById[id].label}
                    </li>
                  ) : null,
                )
              ) : (
                <li className="text-sm text-muted">None yet. Pick some to get recommendations.</li>
              )}
            </ul>
          </>
        )}
        <label className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-surface-muted px-4 py-3">
          <span>
            <span className="block text-sm font-semibold">Explain news in simple words</span>
            <span className="block text-xs text-muted">Short summaries and word explanations for learners of any age</span>
          </span>
          <input
            type="checkbox"
            role="switch"
            checked={social.simpleMode}
            onChange={(e) => setSimpleMode(e.target.checked)}
            className="size-5 accent-[var(--accent)]"
          />
        </label>
      </section>

      <section className="border-b border-border">
        <h2 className="px-4 pb-1 pt-4 text-lg font-bold tracking-tight">Recommended for you</h2>
        <p className="px-4 text-sm text-muted">Based only on your interests and the sources you follow.</p>
        {picks.map(({ item, reason }) => (
          <PostCard key={item.id} item={item} now={now} reason={reason} />
        ))}
      </section>

      <section className="border-b border-border px-4 py-4">
        <h2 className="text-lg font-bold tracking-tight">Following</h2>
        <ul className="mt-2">
          {social.following
            .filter((id): id is SourceId => id in sources)
            .map((id) => (
              <li key={id} className="flex items-center gap-3 py-2">
                <SourceAvatar id={id} size={36} />
                <span className="min-w-0 flex-1 truncate font-semibold">{sources[id].name}</span>
                <FollowButton id={id} />
              </li>
            ))}
        </ul>
        {suggested.length ? (
          <>
            <h3 className="mt-4 text-sm font-semibold text-muted">You might like</h3>
            <ul className="mt-1">
              {suggested.map((id) => (
                <li key={id} className="flex items-center gap-3 py-2">
                  <SourceAvatar id={id} size={36} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{sources[id].name}</span>
                    <span className="block truncate text-xs text-muted">{sources[id].bio}</span>
                  </span>
                  <FollowButton id={id} />
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </section>
    </>
  );
}
