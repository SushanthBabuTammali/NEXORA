"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import {
  getSocial,
  mergeSocial,
  onSocialChange,
  resetAccountState,
  syncedKeys,
  type SyncedState,
} from "@/lib/social-store";
import { accountsEnabled, supabase } from "@/lib/supabase";

type AuthValue = {
  enabled: boolean;
  ready: boolean;
  user: User | null;
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (email: string, password: string, name: string) => Promise<string | null>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthValue>({
  enabled: false,
  ready: true,
  user: null,
  signIn: async () => "Accounts aren't switched on yet.",
  signUp: async () => "Accounts aren't switched on yet.",
  signOut: async () => {},
});

export const useAuth = () => useContext(AuthContext);

type ProfileRow = {
  id: string;
  display_name: string | null;
  interests: string[] | null;
  following: string[] | null;
  bookmarked: string[] | null;
  liked: string[] | null;
  reposted: string[] | null;
  opened: string[] | null;
  onboarded: boolean | null;
  simple_mode: boolean | null;
};

function toRow(id: string, s: SyncedState): ProfileRow {
  return {
    id,
    display_name: s.displayName,
    interests: s.interests,
    following: s.following,
    bookmarked: s.bookmarked,
    liked: s.liked,
    reposted: s.reposted,
    opened: s.opened,
    onboarded: s.onboarded,
    simple_mode: s.simpleMode,
  };
}

function fromRow(row: ProfileRow): Partial<SyncedState> {
  const out: Partial<SyncedState> = {};
  if (row.display_name) out.displayName = row.display_name;
  if (row.interests) out.interests = row.interests;
  if (row.following) out.following = row.following;
  if (row.bookmarked) out.bookmarked = row.bookmarked;
  if (row.liked) out.liked = row.liked;
  if (row.reposted) out.reposted = row.reposted;
  if (row.opened) out.opened = row.opened;
  if (row.onboarded !== null) out.onboarded = row.onboarded;
  if (row.simple_mode !== null) out.simpleMode = row.simple_mode;
  return out;
}

const union = (a: string[] = [], b: string[] = []) => [...new Set([...a, ...b])];

function synced(): SyncedState {
  const s = getSocial();
  return Object.fromEntries(syncedKeys.map((k) => [k, s[k]])) as SyncedState;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(!accountsEnabled);
  const loadedFor = useRef<string | null>(null);

  // Track the session.
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  // When someone signs in: load their profile, merge what they did as a guest, save back.
  useEffect(() => {
    if (!supabase || !user || loadedFor.current === user.id) return;
    loadedFor.current = user.id;
    const client = supabase;
    (async () => {
      const { data } = await client.from("profiles").select("*").eq("id", user.id).maybeSingle<ProfileRow>();
      const local = synced();
      const remote = data ? fromRow(data) : {};
      const merged: SyncedState = {
        ...local,
        ...remote,
        displayName: remote.displayName || local.displayName || (user.user_metadata?.display_name as string) || "",
        interests: union(remote.interests, local.interests),
        following: union(remote.following, local.following),
        bookmarked: union(remote.bookmarked, local.bookmarked),
        liked: union(remote.liked, local.liked),
        reposted: union(remote.reposted, local.reposted),
        opened: union(remote.opened, local.opened).slice(-500),
      };
      mergeSocial(merged);
      await client.from("profiles").upsert(toRow(user.id, merged));
    })();
  }, [user]);

  // Save changes to the account, batched.
  useEffect(() => {
    if (!supabase || !user) return;
    const client = supabase;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let last = JSON.stringify(synced());
    const unsubscribe = onSocialChange(() => {
      const next = JSON.stringify(synced());
      if (next === last || loadedFor.current !== user.id) return;
      last = next;
      clearTimeout(timer);
      timer = setTimeout(() => {
        client.from("profiles").upsert(toRow(user.id, synced()));
      }, 800);
    });
    return () => {
      clearTimeout(timer);
      unsubscribe();
    };
  }, [user]);

  const value: AuthValue = {
    enabled: accountsEnabled,
    ready,
    user,
    async signIn(email, password) {
      if (!supabase) return "Accounts aren't switched on yet.";
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      return error ? friendly(error.message) : null;
    },
    async signUp(email, password, name) {
      if (!supabase) return "Accounts aren't switched on yet.";
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { display_name: name }, emailRedirectTo: `${location.origin}/profile` },
      });
      if (error) return friendly(error.message);
      mergeSocial({ displayName: name });
      return data.session ? null : "CHECK_EMAIL";
    },
    async signOut() {
      if (!supabase) return;
      await supabase.auth.signOut();
      loadedFor.current = null;
      resetAccountState();
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function friendly(message: string) {
  if (/invalid login/i.test(message)) return "That email and password don't match. Try again?";
  if (/already registered/i.test(message)) return "There's already an account with that email. Try signing in.";
  if (/password/i.test(message) && /6|short|weak/i.test(message)) return "Please use a password with at least 8 characters.";
  if (/rate limit/i.test(message)) return "Too many tries. Please wait a minute and try again.";
  if (/email not confirmed/i.test(message)) return "Please confirm your email first. Check your inbox for the link.";
  return message;
}
