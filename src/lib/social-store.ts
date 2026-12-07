"use client";

import { useSyncExternalStore } from "react";

/**
 * Per-person social state: likes, reposts, bookmarks, follows, interests, and the visitor's
 * own comments and posts. Kept in localStorage; when someone signs in, lib/auth.tsx syncs
 * the synced fields to their account so it follows them to every device.
 */

export type LocalComment = { id: string; itemId: string; parentId?: string; text: string; at: string };
export type LocalPost = { id: string; text: string; at: string };

export type SocialState = {
  liked: string[];
  reposted: string[];
  bookmarked: string[];
  following: string[];
  interests: string[];
  /** Articles the person has opened, for "read before you repost". */
  opened: string[];
  onboarded: boolean;
  simpleMode: boolean;
  comments: LocalComment[];
  posts: LocalPost[];
  displayName: string;
};

/** Fields stored on the account when signed in. */
export const syncedKeys = [
  "liked",
  "reposted",
  "bookmarked",
  "following",
  "interests",
  "opened",
  "onboarded",
  "simpleMode",
  "displayName",
] as const;
export type SyncedState = Pick<SocialState, (typeof syncedKeys)[number]>;

const KEY = "nexora-social-v1";
export const emptyState: SocialState = {
  liked: [],
  reposted: [],
  bookmarked: [],
  following: ["verge", "openai", "3b1b"],
  interests: [],
  opened: [],
  onboarded: false,
  simpleMode: true,
  comments: [],
  posts: [],
  displayName: "",
};

let state: SocialState = emptyState;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) state = { ...emptyState, ...JSON.parse(saved) };
  } catch {
    // storage unavailable: keep defaults for this visit
  }
}

function save(next: SocialState) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY) {
      loaded = false;
      load();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useSocial(): SocialState {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return state;
    },
    () => emptyState,
  );
}

/** For the account sync: read the current state and hear about every change. */
export function getSocial() {
  load();
  return state;
}
export function onSocialChange(listener: () => void) {
  return subscribe(listener);
}

/** Apply state loaded from an account. */
export function mergeSocial(patch: Partial<SocialState>) {
  load();
  save({ ...state, ...patch });
}

/** Signing out: keep this device's own posts and comments, reset account-linked data. */
export function resetAccountState() {
  load();
  save({ ...emptyState, posts: state.posts, comments: state.comments, simpleMode: state.simpleMode });
}

type ListKey = "liked" | "reposted" | "bookmarked" | "following" | "interests";

export function toggle(list: ListKey, id: string) {
  load();
  const has = state[list].includes(id);
  save({ ...state, [list]: has ? state[list].filter((x) => x !== id) : [...state[list], id] });
  return !has;
}

export function markOpened(id: string) {
  load();
  if (state.opened.includes(id)) return;
  save({ ...state, opened: [...state.opened, id].slice(-500) });
}

export function setInterests(interests: string[]) {
  load();
  save({ ...state, interests, onboarded: true });
}

export function setSimpleMode(simpleMode: boolean) {
  load();
  save({ ...state, simpleMode });
}

const uid = () => Math.random().toString(36).slice(2, 10);

export function addComment(itemId: string, text: string, parentId?: string) {
  load();
  save({
    ...state,
    comments: [...state.comments, { id: uid(), itemId, parentId, text, at: new Date().toISOString() }],
  });
}

export function addPost(text: string) {
  load();
  save({ ...state, posts: [{ id: uid(), text, at: new Date().toISOString() }, ...state.posts] });
}

export function deletePost(id: string) {
  load();
  save({ ...state, posts: state.posts.filter((post) => post.id !== id) });
}

export function setDisplayName(displayName: string) {
  load();
  save({ ...state, displayName });
}
