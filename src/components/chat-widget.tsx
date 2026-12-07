"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from "motion/react";
import { ArrowUp, Check, Copy, Mail, MessageCircle, X } from "lucide-react";
import { mailto, owner } from "@/lib/site";
import { cn } from "@/lib/utils";

const OPEN_EVENT = "nexora:open-chat";

export function openChat() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

type Msg = { from: "me" | "you"; text: string };

const topics = [
  { label: "I'm hiring", reply: "Brilliant, thank you! Which role is it, and is it in data, analytics or AI? A link to the job description helps too." },
  { label: "Question about NEXORA", reply: "Happy to explain. NEXORA is built with Next.js, TypeScript and Tailwind, and pulls live AI news from RSS and YouTube. What would you like to know?" },
  { label: "Let's collaborate", reply: "Sounds great. Tell me a little about the project and what you have in mind." },
  { label: "Just saying hi", reply: "Hi! 👋 Thanks for stopping by. Anything you liked, or anything I should improve?" },
];

const greeting: Msg[] = [
  { from: "me", text: `Hi, I'm ${owner.shortName} 👋 I designed and built NEXORA.` },
  { from: "me", text: "I'm looking for data and AI roles in the UK. What brings you here?" },
];

const STORE = "nexora-chat-v1";

function restore(): { messages: Msg[]; stage: string } | null {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(sessionStorage.getItem(STORE) ?? "null");
  } catch {
    return null;
  }
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const onReels = usePathname().startsWith("/reels");
  const [messages, setMessages] = useState<Msg[]>(() => restore()?.messages ?? greeting);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const [stage, setStage] = useState<"chat" | "details" | "sent">(() => {
    const saved = restore()?.stage;
    return saved === "details" ? "details" : "chat";
  });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [copied, setCopied] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORE, JSON.stringify({ messages, stage }));
    } catch {}
  }, [messages, stage]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, stage, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    setTimeout(() => inputRef.current?.focus(), 250);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const visitorCount = messages.filter((msg) => msg.from === "you").length;

  function reply(text: string, delay = 900) {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((list) => [...list, { from: "me", text }]);
    }, delay);
  }

  function send(text: string) {
    const clean = text.trim();
    if (!clean) return;
    setMessages((list) => [...list, { from: "you", text: clean }]);
    setDraft("");
    const topic = topics.find((t) => t.label === clean);
    if (visitorCount === 0) {
      reply(topic?.reply ?? "Thanks for the message! Tell me a bit more and I'll get back to you.");
    } else if (stage === "chat") {
      reply("Got it, thanks. Add your name and email below and I'll send this straight to my inbox. I usually reply within a day.");
      setTimeout(() => setStage("details"), 950);
    }
  }

  function transcript() {
    return messages.map((msg) => `${msg.from === "you" ? name || "Visitor" : owner.shortName}: ${msg.text}`).join("\n\n");
  }

  function submitDetails(event: React.FormEvent) {
    event.preventDefault();
    const body = `${transcript()}\n\n---\nFrom: ${name}\nReply to: ${email}\nSent from the NEXORA chat`;
    window.location.href = mailto(`NEXORA chat from ${name}`, body);
    setStage("sent");
    setMessages((list) => [
      ...list,
      { from: "me", text: `Thanks ${name.split(" ")[0]}! Your email app should open with the message ready to send to ${owner.email}.` },
    ]);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(owner.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  }

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <AnimatePresence>
          {!open && (
            <m.button
              key="launcher"
              type="button"
              onClick={() => setOpen(true)}
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className={cn(onReels && "max-sm:hidden", "fixed bottom-20 right-4 z-50 flex h-14 items-center gap-2.5 rounded-full bg-accent pl-4 pr-5 font-semibold text-accent-foreground shadow-xl shadow-accent/30 sm:bottom-6 sm:right-6")}
              aria-label={`Chat with ${owner.shortName}`}
            >
              <span className="relative">
                <MessageCircle className="size-6" aria-hidden />
                <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-accent bg-emerald-400" />
              </span>
              <span className="hidden sm:inline">Chat with me</span>
            </m.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {open && (
            <m.section
              key="panel"
              role="dialog"
              aria-label={`Chat with ${owner.shortName}`}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              style={{ transformOrigin: "bottom right" }}
              className="fixed inset-x-2 bottom-2 z-[60] flex max-h-[min(640px,calc(100dvh-1rem))] flex-col overflow-hidden rounded-[28px] border border-border bg-surface/95 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[380px]"
            >
              <header className="flex items-center gap-3 border-b border-border px-4 py-3">
                <span className="relative flex size-10 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
                  ST
                  <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-surface bg-emerald-400" />
                </span>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="font-semibold">{owner.shortName}</p>
                  <p className="text-xs text-muted">Replies by email · usually within a day</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex size-9 items-center justify-center rounded-full hover:bg-surface-muted"
                  aria-label="Close chat"
                >
                  <X className="size-5" aria-hidden />
                </button>
              </header>

              <div ref={listRef} className="flex-1 space-y-2 overflow-y-auto px-4 py-4" aria-live="polite">
                {messages.map((msg, i) => (
                  <m.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className={cn("flex", msg.from === "you" ? "justify-end" : "justify-start")}
                  >
                    <p
                      className={cn(
                        "max-w-[82%] whitespace-pre-wrap rounded-[20px] px-3.5 py-2 text-[15px] leading-snug",
                        msg.from === "you"
                          ? "rounded-br-md bg-accent text-accent-foreground"
                          : "rounded-bl-md bg-surface-muted text-foreground",
                      )}
                    >
                      {msg.text}
                    </p>
                  </m.div>
                ))}
                {typing && (
                  <div className="flex">
                    <p className="flex gap-1 rounded-[20px] rounded-bl-md bg-surface-muted px-4 py-3" aria-label={`${owner.shortName} is typing`}>
                      {[0, 1, 2].map((dot) => (
                        <span
                          key={dot}
                          className="size-1.5 animate-bounce rounded-full bg-muted"
                          style={{ animationDelay: `${dot * 120}ms` }}
                        />
                      ))}
                    </p>
                  </div>
                )}
                {visitorCount === 0 && !typing && (
                  <div className="flex flex-wrap justify-end gap-2 pt-2">
                    {topics.map((topic) => (
                      <button
                        key={topic.label}
                        type="button"
                        onClick={() => send(topic.label)}
                        className="rounded-full border border-accent/40 px-3 py-1.5 text-sm text-accent transition-colors hover:bg-accent-soft"
                      >
                        {topic.label}
                      </button>
                    ))}
                  </div>
                )}
                {stage === "details" && !typing && (
                  <form onSubmit={submitDetails} className="mt-3 space-y-2 rounded-2xl border border-border bg-background p-3">
                    <label className="block text-xs font-medium text-muted">
                      Your name
                      <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                        className="mt-1 w-full rounded-xl border border-border bg-surface px-3 py-2 text-[15px] text-foreground"
                      />
                    </label>
                    <label className="block text-xs font-medium text-muted">
                      Your email (so I can reply)
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        className="mt-1 w-full rounded-xl border border-border bg-surface px-3 py-2 text-[15px] text-foreground"
                      />
                    </label>
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-foreground py-2.5 font-semibold text-background transition-opacity hover:opacity-90"
                    >
                      <Mail className="size-4" aria-hidden /> Send to {owner.shortName}
                    </button>
                    <p className="text-center text-[11px] text-subtle">Opens your email app with the chat ready to send.</p>
                  </form>
                )}
              </div>

              <div className="border-t border-border px-3 pb-3 pt-2">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="mb-2 flex w-full items-center justify-center gap-1.5 text-xs text-muted hover:text-foreground"
                >
                  {copied ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
                  {copied ? "Copied" : owner.email}
                </button>
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    send(draft);
                  }}
                  className="flex items-end gap-2 rounded-[22px] border border-border bg-background py-1.5 pl-4 pr-1.5"
                >
                  <label htmlFor="chat-input" className="sr-only">
                    Message
                  </label>
                  <textarea
                    id="chat-input"
                    ref={inputRef}
                    rows={1}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        send(draft);
                      }
                    }}
                    placeholder="Message…"
                    className="max-h-28 flex-1 resize-none bg-transparent py-1.5 text-[15px] outline-none placeholder:text-subtle"
                  />
                  <button
                    type="submit"
                    disabled={!draft.trim()}
                    className="flex size-8 items-center justify-center rounded-full bg-accent text-accent-foreground transition-opacity disabled:opacity-30"
                    aria-label="Send message"
                  >
                    <ArrowUp className="size-4" aria-hidden />
                  </button>
                </form>
              </div>
            </m.section>
          )}
        </AnimatePresence>
      </LazyMotion>
    </MotionConfig>
  );
}
