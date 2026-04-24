import { METRIC_ORDER, type DailyEntry } from "./types";

export type BackupFile = {
  app: "calldashboard";
  version: 1;
  exportedAt: string;
  entries: DailyEntry[];
};

export function buildBackup(entries: DailyEntry[]): BackupFile {
  return {
    app: "calldashboard",
    version: 1,
    exportedAt: new Date().toISOString(),
    entries,
  };
}

function toInt(v: unknown): number {
  const n = Number(v);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.floor(n));
}

function isIsoDate(s: unknown): s is string {
  return typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);
}

export function parseBackup(raw: string): DailyEntry[] {
  const data = JSON.parse(raw);
  const list: unknown[] = Array.isArray(data)
    ? data
    : Array.isArray(data?.entries)
      ? data.entries
      : [];

  if (list.length === 0) {
    throw new Error("No entries found in file.");
  }

  const out: DailyEntry[] = [];
  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    const obj = item as Record<string, unknown>;
    if (!isIsoDate(obj.date)) continue;
    const entry: DailyEntry = {
      id: String(obj.id ?? obj.date),
      date: obj.date,
      callsMade: toInt(obj.callsMade),
      conversations: toInt(obj.conversations),
      fullPitch: toInt(obj.fullPitch),
      interested: toInt(obj.interested),
      notInterested: toInt(obj.notInterested),
      bookedCalls: toInt(obj.bookedCalls),
      followUps: toInt(obj.followUps),
      closedWon: toInt(obj.closedWon),
      closedLost: toInt(obj.closedLost),
      nurture: toInt(obj.nurture),
    };
    for (const key of METRIC_ORDER) {
      entry[key] = toInt(obj[key]);
    }
    out.push(entry);
  }

  if (out.length === 0) {
    throw new Error("File had no valid entries (need date + numeric fields).");
  }

  return out;
}

export function mergeEntries(current: DailyEntry[], incoming: DailyEntry[]): DailyEntry[] {
  const byDate = new Map<string, DailyEntry>();
  for (const e of current) byDate.set(e.date, e);
  for (const e of incoming) byDate.set(e.date, e);
  return Array.from(byDate.values()).sort((a, b) => a.date.localeCompare(b.date));
}

export function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
