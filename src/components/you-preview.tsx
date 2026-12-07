"use client";

import { useState } from "react";
import { Bell, Bookmark, Check } from "lucide-react";
import { interests, stories } from "@/lib/sample-data";
import { cn } from "@/lib/utils";

export function YouPreview() {
  const [followed, setFollowed] = useState<string[]>(["Research", "Agents"]);
  const [saved, setSaved] = useState<string[]>([stories[0].id]);

  const toggle = (list: string[], value: string) =>
    list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <div className="rounded-3xl border border-border bg-surface p-6 lg:col-span-2">
        <h3 className="text-lg font-semibold tracking-tight">Follow interests</h3>
        <p className="mt-1 text-sm text-muted">
          Pick topics to shape your feed. Choices last for this visit only until accounts arrive.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Interests">
          {interests.map((interest) => {
            const on = followed.includes(interest);
            return (
              <li key={interest}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFollowed((list) => toggle(list, interest))}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm transition-colors",
                    on
                      ? "border-foreground bg-foreground text-background"
                      : "border-border-strong text-foreground hover:bg-surface-muted",
                  )}
                >
                  {on ? <Check className="size-3.5" aria-hidden /> : null}
                  {interest}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-xs text-subtle" aria-live="polite">
          Following {followed.length} {followed.length === 1 ? "topic" : "topics"}
        </p>

        <h3 className="mt-8 text-lg font-semibold tracking-tight">Bookmarks</h3>
        <ul className="mt-3 divide-y divide-border">
          {stories.slice(0, 3).map((story) => {
            const on = saved.includes(story.id);
            return (
              <li key={story.id} className="flex items-center justify-between gap-4 py-3">
                <span className="text-sm leading-snug">{story.title}</span>
                <button
                  type="button"
                  aria-pressed={on}
                  aria-label={`${on ? "Remove bookmark" : "Bookmark"}: ${story.title}`}
                  onClick={() => setSaved((list) => toggle(list, story.id))}
                  className={cn(
                    "inline-flex size-10 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-surface-muted",
                    on ? "text-accent" : "text-subtle",
                  )}
                >
                  <Bookmark className={cn("size-[18px]", on && "fill-current")} aria-hidden />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="relative overflow-hidden rounded-3xl bg-foreground p-6 text-background">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 -right-20 size-64 rounded-full bg-[radial-gradient(closest-side,var(--orb-a),transparent)] opacity-60"
        />
        <div className="relative">
          <Bell className="size-5 opacity-80" aria-hidden />
          <h3 className="mt-4 text-lg font-semibold tracking-tight">Your daily briefing</h3>
          <p className="mt-2 text-sm leading-relaxed opacity-75">
            Each morning, a short summary built from the topics you follow, with links to every
            source.
          </p>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-t border-background/15 pt-3">
              <dt className="opacity-65">Delivery</dt>
              <dd>07:00, weekdays</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-background/15 pt-3">
              <dt className="opacity-65">Topics</dt>
              <dd className="text-right">{followed.length ? followed.join(", ") : "None yet"}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-background/15 pt-3">
              <dt className="opacity-65">Saved</dt>
              <dd>
                {saved.length} {saved.length === 1 ? "story" : "stories"}
              </dd>
            </div>
          </dl>
          <p className="mt-6 text-xs opacity-60">Accounts and delivery arrive in a later milestone.</p>
        </div>
      </div>
    </div>
  );
}
