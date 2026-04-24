import type { DailyEntry } from "./types";

const STORAGE_KEY = "calldash.entries.v1";

export function loadEntries(): DailyEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as DailyEntry[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function saveEntries(entries: DailyEntry[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function upsertEntry(entries: DailyEntry[], entry: DailyEntry): DailyEntry[] {
  const idx = entries.findIndex((e) => e.date === entry.date);
  if (idx === -1) {
    return [...entries, entry].sort((a, b) => a.date.localeCompare(b.date));
  }
  const next = [...entries];
  next[idx] = entry;
  return next.sort((a, b) => a.date.localeCompare(b.date));
}

export function removeEntry(entries: DailyEntry[], date: string): DailyEntry[] {
  return entries.filter((e) => e.date !== date);
}
