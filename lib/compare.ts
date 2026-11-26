"use client";

// Compare state lives in localStorage (max 3 slugs) so it survives navigation.
// Components listen for the "tbm-compare-changed" window event to re-read it.
export const COMPARE_KEY = "tbm-compare";
export const COMPARE_MAX = 3;
export const COMPARE_EVENT = "tbm-compare-changed";

export function readCompare(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(COMPARE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === "string") : [];
  } catch {
    return [];
  }
}

export function writeCompare(slugs: string[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(COMPARE_KEY, JSON.stringify(slugs.slice(0, COMPARE_MAX)));
  window.dispatchEvent(new Event(COMPARE_EVENT));
}

export function toggleCompare(slug: string): string[] {
  const current = readCompare();
  const next = current.includes(slug)
    ? current.filter((s) => s !== slug)
    : [...current, slug].slice(0, COMPARE_MAX);
  writeCompare(next);
  return next;
}

export function clearCompare() {
  writeCompare([]);
}
