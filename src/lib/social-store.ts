"use client";

import { useSyncExternalStore } from "react";

/**
 * Per-browser social state: likes, reposts, bookmarks, follows, and the visitor's own
 * comments and posts. Stored in localStorage; nothing leaves the device.
 */

export type LocalComment = { id: string; itemId: string; parentId?: string; text: string; at: string };
export type LocalPost = { id: string; text: string; at: string };

type State = {
  liked: string[];
  reposted: string[];
  bookmarked: string[];
  following: string[];
  comments: LocalComment[];
  posts: LocalPost[];
  displayName: string;
};

const KEY = "nexora-social-v1";
const empty: State = {
  liked: [],
  reposted: [],
  bookmarked: [],
  following: ["openai", "anthropic", "3b1b"],
  comments: [],
  posts: [],
  displayName: "",
};

let state: State = empty;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) state = { ...empty, ...JSON.parse(saved) };
  } catch {
    // storage unavailable: keep defaults for this visit
  }
}

function save(next: State) {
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

export function useSocial(): State {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return state;
    },
    () => empty,
  );
}

type ListKey = "liked" | "reposted" | "bookmarked" | "following";

export function toggle(list: ListKey, id: string) {
  load();
  const has = state[list].includes(id);
  save({ ...state, [list]: has ? state[list].filter((x) => x !== id) : [...state[list], id] });
  return !has;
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
