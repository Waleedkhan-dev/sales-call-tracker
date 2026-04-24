import { emptyEntry, METRIC_ORDER, type DailyEntry, type MetricKey } from "./types";

export function sumEntries(entries: DailyEntry[]): DailyEntry {
  const base = emptyEntry("total");
  for (const entry of entries) {
    for (const key of METRIC_ORDER) {
      base[key] += entry[key];
    }
  }
  return base;
}

export function todayIso(): string {
  const d = new Date();
  const tz = d.getTimezoneOffset() * 60_000;
  return new Date(d.getTime() - tz).toISOString().slice(0, 10);
}

export function startOfWeekIso(date: Date = new Date()): string {
  const d = new Date(date);
  const day = d.getDay();
  const diff = (day + 6) % 7;
  d.setDate(d.getDate() - diff);
  d.setHours(0, 0, 0, 0);
  const tz = d.getTimezoneOffset() * 60_000;
  return new Date(d.getTime() - tz).toISOString().slice(0, 10);
}

export function entriesInLastDays(entries: DailyEntry[], days: number): DailyEntry[] {
  const today = new Date(todayIso());
  const cutoff = new Date(today);
  cutoff.setDate(cutoff.getDate() - (days - 1));
  const cutoffIso = cutoff.toISOString().slice(0, 10);
  return entries.filter((e) => e.date >= cutoffIso);
}

export function entriesThisWeek(entries: DailyEntry[]): DailyEntry[] {
  const start = startOfWeekIso();
  return entries.filter((e) => e.date >= start);
}

export function rate(numerator: number, denominator: number): number {
  if (denominator === 0) return 0;
  return (numerator / denominator) * 100;
}

export function formatPct(value: number): string {
  return `${value.toFixed(1)}%`;
}

export type ConversionRates = {
  callsToConversations: number;
  conversationsToInterested: number;
  interestedToBooked: number;
  bookedToClosedWon: number;
};

export function conversionRates(entry: DailyEntry): ConversionRates {
  return {
    callsToConversations: rate(entry.conversations, entry.callsMade),
    conversationsToInterested: rate(entry.interested, entry.conversations),
    interestedToBooked: rate(entry.bookedCalls, entry.interested),
    bookedToClosedWon: rate(entry.closedWon, entry.bookedCalls),
  };
}

export function metricDelta(
  current: DailyEntry,
  previous: DailyEntry | undefined,
  key: MetricKey,
): number | null {
  if (!previous) return null;
  return current[key] - previous[key];
}
