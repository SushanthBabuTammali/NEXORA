"use client";

import { useMemo, useState } from "react";
import { LazyMotion, domAnimation, m } from "motion/react";
import { Heart, MessageCircle } from "lucide-react";
import { PersonAvatar } from "@/components/avatar";
import { sampleThread, type Comment } from "@/lib/comments";
import type { FeedItem } from "@/lib/feed-core";
import { timeAgo } from "@/lib/format";
import { unkindWords } from "@/lib/kindness";
import { addComment, setDisplayName, toggle, useSocial, type LocalComment } from "@/lib/social-store";
import { cn } from "@/lib/utils";

export function CommentThread({ item, compactMode = false }: { item: FeedItem; compactMode?: boolean }) {
  const social = useSocial();
  const thread = useMemo(() => sampleThread(item), [item]);
  const mine = social.comments.filter((c) => c.itemId === item.id);
  const [sort, setSort] = useState<"top" | "new">("top");

  const topMine = mine.filter((c) => !c.parentId);
  const sample = sort === "top" ? thread : [...thread].reverse();

  return (
    <LazyMotion features={domAnimation} strict>
      <section id="replies" aria-label="Replies" className="scroll-mt-16">
        <ReplyBox itemId={item.id} placeholder="Post your reply" autoFocus={false} />
        <div className="flex items-center justify-between border-b border-border px-4 py-2 text-xs text-muted">
          <span>Sample community discussion + your replies</span>
          <div className="flex gap-1" role="group" aria-label="Sort replies">
            {(["top", "new"] as const).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={sort === key}
                onClick={() => setSort(key)}
                className="rounded-full px-2.5 py-1 capitalize aria-pressed:bg-surface-muted aria-pressed:font-semibold aria-pressed:text-foreground"
              >
                {key}
              </button>
            ))}
          </div>
        </div>
        {[...topMine].reverse().map((c) => (
          <LocalCommentRow key={c.id} comment={c} itemId={item.id} all={mine} compactMode={compactMode} />
        ))}
        {sample.map((c) => (
          <CommentRow key={c.id} comment={c} itemId={item.id} mine={mine} compactMode={compactMode} />
        ))}
      </section>
    </LazyMotion>
  );
}

function ReplyBox({
  itemId,
  parentId,
  placeholder,
  autoFocus,
  onDone,
}: {
  itemId: string;
  parentId?: string;
  placeholder: string;
  autoFocus: boolean;
  onDone?: () => void;
}) {
  const social = useSocial();
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [nudged, setNudged] = useState(false);
  const needsName = !social.displayName;
  const unkind = unkindWords(text);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!text.trim()) return;
        if (unkind.length && !nudged) {
          setNudged(true);
          return;
        }
        if (needsName) setDisplayName(name.trim() || "Guest");
        addComment(itemId, text.trim(), parentId);
        setText("");
        setNudged(false);
        onDone?.();
      }}
      className={cn("flex gap-3 px-4 py-3", !parentId && "border-b border-border")}
    >
      <PersonAvatar name={social.displayName || name || "You"} hue={262} size={parentId ? 28 : 40} />
      <div className="min-w-0 flex-1 space-y-2">
        {needsName && (
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            aria-label="Your name"
            maxLength={40}
            className="w-full rounded-lg border border-border bg-transparent px-3 py-1.5 text-sm outline-none focus:border-accent"
          />
        )}
        <div className="flex items-end gap-2">
          <textarea
            rows={1}
            value={text}
            autoFocus={autoFocus}
            onChange={(e) => setText(e.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
            maxLength={500}
            className="min-h-9 flex-1 resize-none bg-transparent py-1.5 text-[17px] outline-none placeholder:text-subtle"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground transition-opacity disabled:opacity-40"
          >
            {nudged && unkind.length ? "Post anyway" : "Reply"}
          </button>
        </div>
        {nudged && unkind.length ? (
          <p role="status" className="rounded-xl bg-amber-500/10 px-3 py-2 text-sm text-amber-800 dark:text-amber-200">
            This might come across as unkind (&ldquo;{unkind[0]}&rdquo;). NEXORA is a place to learn together. Want to
            rephrase it?
          </p>
        ) : null}
      </div>
    </form>
  );
}

function Row({
  name,
  handle,
  hue,
  ago,
  text,
  likeKey,
  you,
  depth,
  onReply,
  children,
}: {
  name: string;
  handle: string;
  hue: number;
  ago: string;
  text: string;
  likeKey: string;
  you?: boolean;
  depth: number;
  onReply: () => void;
  children?: React.ReactNode;
}) {
  const social = useSocial();
  const liked = social.liked.includes(likeKey);
  return (
    <m.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(depth === 0 && "border-b border-border")}
    >
      <div className={cn("flex gap-3 px-4 pt-3", depth > 0 && "pl-[68px]")}>
        <PersonAvatar name={name} hue={hue} size={depth > 0 ? 28 : 40} />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1 text-[15px]">
            <span className="truncate font-bold">{name}</span>
            {you && <span className="rounded bg-accent-soft px-1.5 text-[11px] font-semibold text-accent">You</span>}
            <span className="truncate text-muted">@{handle}</span>
            <span className="text-muted">· {ago}</span>
          </p>
          <p className="mt-0.5 whitespace-pre-wrap break-words text-[15px] leading-5">{text}</p>
          <div className="-ml-2 flex items-center gap-4 pb-1 text-[13px] text-muted">
            <button
              type="button"
              onClick={onReply}
              className="flex items-center gap-1 rounded-full p-2 hover:text-accent"
              aria-label={`Reply to ${name}`}
            >
              <MessageCircle className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => toggle("liked", likeKey)}
              aria-pressed={liked}
              aria-label={liked ? "Unlike reply" : "Like reply"}
              className={cn("flex items-center gap-1 rounded-full p-2 hover:text-pink-600", liked && "text-pink-600")}
            >
              <Heart className={cn("size-4", liked && "fill-current")} aria-hidden />
            </button>
          </div>
        </div>
      </div>
      {children}
    </m.div>
  );
}

function CommentRow({
  comment,
  itemId,
  mine,
  depth = 0,
  compactMode,
}: {
  comment: Comment;
  itemId: string;
  mine: LocalComment[];
  depth?: number;
  compactMode: boolean;
}) {
  const [replying, setReplying] = useState(false);
  const myReplies = mine.filter((c) => c.parentId === comment.id);
  return (
    <Row
      name={comment.author.name}
      handle={comment.author.handle}
      hue={comment.author.hue}
      ago={comment.ago}
      text={comment.text}
      likeKey={comment.id}
      depth={depth}
      onReply={() => setReplying((v) => !v)}
    >
      {comment.replies.map((reply) => (
        <CommentRow key={reply.id} comment={reply} itemId={itemId} mine={mine} depth={depth + 1} compactMode={compactMode} />
      ))}
      {myReplies.map((reply) => (
        <LocalCommentRow key={reply.id} comment={reply} itemId={itemId} all={mine} depth={depth + 1} compactMode={compactMode} />
      ))}
      {replying && (
        <div className="pl-12">
          <ReplyBox
            itemId={itemId}
            parentId={comment.id}
            placeholder={`Reply to @${comment.author.handle}`}
            autoFocus
            onDone={() => setReplying(false)}
          />
        </div>
      )}
    </Row>
  );
}

function LocalCommentRow({
  comment,
  itemId,
  all,
  depth = 0,
  compactMode,
}: {
  comment: LocalComment;
  itemId: string;
  all: LocalComment[];
  depth?: number;
  compactMode: boolean;
}) {
  const social = useSocial();
  const [replying, setReplying] = useState(false);
  const name = social.displayName || "You";
  return (
    <Row
      name={name}
      handle={name.toLowerCase().replace(/[^a-z0-9]+/g, "") || "you"}
      hue={262}
      ago={timeAgo(comment.at)}
      text={comment.text}
      likeKey={comment.id}
      you
      depth={depth}
      onReply={() => setReplying((v) => !v)}
    >
      {all
        .filter((c) => c.parentId === comment.id)
        .map((reply) => (
          <LocalCommentRow key={reply.id} comment={reply} itemId={itemId} all={all} depth={depth + 1} compactMode={compactMode} />
        ))}
      {replying && (
        <div className="pl-12">
          <ReplyBox itemId={itemId} parentId={comment.id} placeholder="Add a reply" autoFocus onDone={() => setReplying(false)} />
        </div>
      )}
    </Row>
  );
}
