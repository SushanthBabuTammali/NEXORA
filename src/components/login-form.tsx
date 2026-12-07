"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LazyMotion, domAnimation, m } from "motion/react";
import { Loader2, Lock, Mail, User } from "lucide-react";
import { LogoMark } from "@/components/brand";
import { useAuth } from "@/lib/auth";
import { setDisplayName, useSocial } from "@/lib/social-store";
import { cn } from "@/lib/utils";

export function LoginForm() {
  const auth = useAuth();
  const router = useRouter();
  const social = useSocial();
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: "error" | "info"; text: string } | null>(null);

  if (!auth.enabled) {
    return (
      <div className="px-6 py-10">
        <Brand />
        <div className="mt-6 rounded-3xl border border-border p-5">
          <p className="font-semibold">Create your profile</p>
          <p className="mt-1 text-sm text-muted">
            Accounts with email sign-in are being switched on. For now your profile, interests and follows are saved in
            this browser.
          </p>
          <form
            className="mt-4 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (!name.trim()) return;
              setDisplayName(name.trim());
              router.push(social.onboarded ? "/profile" : "/profile?welcome=1");
            }}
          >
            <Field icon={User} label="Your name" value={name} onChange={setName} autoComplete="name" />
            <button type="submit" className="w-full rounded-full bg-foreground py-3 font-semibold text-background">
              Continue
            </button>
          </form>
        </div>
      </div>
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    const error =
      mode === "signin" ? await auth.signIn(email.trim(), password) : await auth.signUp(email.trim(), password, name.trim());
    setBusy(false);
    if (error === "CHECK_EMAIL") {
      setMessage({ kind: "info", text: `Nearly there! We sent a link to ${email}. Open it to finish creating your account.` });
    } else if (error) {
      setMessage({ kind: "error", text: error });
    } else {
      router.push(mode === "signup" ? "/profile?welcome=1" : "/");
    }
  }

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="px-6 py-10">
        <Brand />
        <div role="tablist" aria-label="Sign in or create account" className="mt-6 flex rounded-full bg-surface-muted p-1">
          {(["signup", "signin"] as const).map((key) => (
            <button
              key={key}
              role="tab"
              type="button"
              aria-selected={mode === key}
              onClick={() => {
                setMode(key);
                setMessage(null);
              }}
              className="relative flex-1 rounded-full py-2 text-sm font-semibold text-muted aria-selected:text-foreground"
            >
              {mode === key && (
                <m.span
                  layoutId="auth-pill"
                  className="absolute inset-0 rounded-full bg-background shadow-sm"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
              <span className="relative">{key === "signup" ? "Create account" : "Sign in"}</span>
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="mt-5 space-y-3">
          {mode === "signup" && <Field icon={User} label="Your name" value={name} onChange={setName} autoComplete="name" />}
          <Field icon={Mail} label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
          <Field
            icon={Lock}
            label="Password"
            type="password"
            value={password}
            onChange={setPassword}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            minLength={8}
            hint={mode === "signup" ? "At least 8 characters" : undefined}
          />
          {message && (
            <p
              role={message.kind === "error" ? "alert" : "status"}
              className={cn(
                "rounded-2xl px-4 py-3 text-sm",
                message.kind === "error" ? "bg-pink-600/10 text-pink-700 dark:text-pink-300" : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
              )}
            >
              {message.text}
            </p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-foreground py-3 font-semibold text-background transition-transform active:scale-[0.98] disabled:opacity-60"
          >
            {busy && <Loader2 className="size-4 animate-spin" aria-hidden />}
            {mode === "signup" ? "Create my account" : "Sign in"}
          </button>
        </form>
        <p className="mt-5 text-center text-xs leading-relaxed text-muted">
          Your account only stores your name, interests, follows and saved posts. No ads, no selling your data.{" "}
          <Link href="/why" className="underline">
            How NEXORA is different
          </Link>
        </p>
      </div>
    </LazyMotion>
  );
}

function Brand() {
  return (
    <div className="text-center">
      <LogoMark className="mx-auto size-12" />
      <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em]">Join NEXORA</h1>
      <p className="mt-1 text-muted">Your own feed of real AI news, explained simply.</p>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  minLength,
  hint,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  autoComplete?: string;
  minLength?: number;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <span className="mt-1 flex items-center gap-2.5 rounded-2xl border border-border bg-surface px-3.5 focus-within:border-accent">
        <Icon className="size-4 text-muted" aria-hidden />
        <input
          required
          type={type}
          value={value}
          minLength={minLength}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          className="min-w-0 flex-1 bg-transparent py-3 text-[15px] outline-none"
        />
      </span>
      {hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
    </label>
  );
}
