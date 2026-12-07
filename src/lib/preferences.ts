"use client";

import { useSyncExternalStore } from "react";

/**
 * Small client-side store for display preferences (theme, motion).
 * Values live in localStorage and are applied to <html> by the inline script in
 * the root layout before first paint; this module keeps React in sync with them.
 */

export type ThemePreference = "light" | "dark" | "system";

const THEME_KEY = "nexora-theme";
const MOTION_KEY = "nexora-motion";
const listeners = new Set<() => void>();

function read(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage can be unavailable (private mode); the change still applies for this visit.
  }
}

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const media = matchMedia("(prefers-color-scheme: dark)");
  const onSystemChange = () => {
    if (getTheme() === "system") applyTheme("system");
  };
  media.addEventListener("change", onSystemChange);
  return () => {
    listeners.delete(listener);
    media.removeEventListener("change", onSystemChange);
  };
}

function getTheme(): ThemePreference {
  const value = read(THEME_KEY);
  return value === "dark" || value === "system" ? value : "light";
}

function applyTheme(theme: ThemePreference) {
  const dark =
    theme === "dark" ||
    (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
  emit();
}

export function setTheme(theme: ThemePreference) {
  write(THEME_KEY, theme);
  applyTheme(theme);
}

export function useTheme(): ThemePreference {
  return useSyncExternalStore(subscribe, getTheme, () => "light");
}

function getMotionPaused() {
  return document.documentElement.classList.contains("motion-paused");
}

export function setMotionPaused(paused: boolean) {
  write(MOTION_KEY, paused ? "paused" : "playing");
  document.documentElement.classList.toggle("motion-paused", paused);
  emit();
}

export function useMotionPaused(): boolean {
  return useSyncExternalStore(subscribe, getMotionPaused, () => false);
}

function getIsDark() {
  return document.documentElement.classList.contains("dark");
}

/** Whether dark mode is showing right now (follows the system when the theme is "system"). */
export function useIsDark(): boolean {
  return useSyncExternalStore(subscribe, getIsDark, () => false);
}
