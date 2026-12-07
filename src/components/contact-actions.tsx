"use client";

import { useState } from "react";
import { Check, Copy, Mail, MessageCircle, Send } from "lucide-react";
import { openChat } from "@/components/chat-widget";
import { mailto, owner } from "@/lib/site";

const reasons = ["A job opportunity", "A question about NEXORA", "Collaboration", "Something else"];

export function ContactActions() {
  const [copied, setCopied] = useState(false);
  const [reason, setReason] = useState(reasons[0]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  return (
    <>
      <section aria-label="Ways to reach me" className="grid gap-3 border-b border-border p-4 sm:grid-cols-2">
        <a
          href={`mailto:${owner.email}`}
          className="group flex items-center gap-3 rounded-2xl border border-border p-4 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/5"
        >
          <span className="flex size-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <Mail className="size-5" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block text-sm text-muted">Email</span>
            <span className="block truncate font-semibold">{owner.email}</span>
          </span>
        </a>
        <button
          type="button"
          onClick={openChat}
          className="group flex items-center gap-3 rounded-2xl border border-border p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/5"
        >
          <span className="flex size-11 items-center justify-center rounded-full bg-emerald-500 text-white">
            <MessageCircle className="size-5" aria-hidden />
          </span>
          <span>
            <span className="block text-sm text-muted">Live chat</span>
            <span className="block font-semibold">Chat with me now</span>
          </span>
        </button>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(owner.email);
              setCopied(true);
              setTimeout(() => setCopied(false), 1600);
            } catch {}
          }}
          className="flex items-center justify-center gap-2 rounded-full border border-border py-2.5 text-sm font-semibold transition-colors hover:bg-surface-muted sm:col-span-2"
          aria-live="polite"
        >
          {copied ? <Check className="size-4 text-emerald-500" aria-hidden /> : <Copy className="size-4" aria-hidden />}
          {copied ? "Email address copied" : "Copy email address"}
        </button>
      </section>

      <section aria-labelledby="message-title" className="border-b border-border px-6 py-8">
        <h2 id="message-title" className="text-xl font-bold">
          Send a message
        </h2>
        <p className="mt-1 text-sm text-muted">This opens your email app with everything filled in.</p>
        <form
          className="mt-4 space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            window.location.href = mailto(`${reason} — from ${name}`, `${message}\n\n— ${name}`);
          }}
        >
          <fieldset>
            <legend className="text-sm font-medium">What&apos;s it about?</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {reasons.map((r) => (
                <label
                  key={r}
                  className="cursor-pointer rounded-full border border-border px-3.5 py-1.5 text-sm transition-colors has-[:checked]:border-foreground has-[:checked]:bg-foreground has-[:checked]:text-background has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring"
                >
                  <input
                    type="radio"
                    name="reason"
                    value={r}
                    checked={reason === r}
                    onChange={() => setReason(r)}
                    className="sr-only"
                  />
                  {r}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="block text-sm font-medium">
            Your name
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              className="mt-1 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-[15px] outline-none focus:border-accent"
            />
          </label>
          <label className="block text-sm font-medium">
            Message
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1 w-full resize-y rounded-xl border border-border bg-surface px-3.5 py-2.5 text-[15px] outline-none focus:border-accent"
            />
          </label>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 font-semibold text-background transition-transform active:scale-95"
          >
            <Send className="size-4" aria-hidden /> Send email
          </button>
        </form>
      </section>
    </>
  );
}
