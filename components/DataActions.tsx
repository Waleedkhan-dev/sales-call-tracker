"use client";

import { useRef, useState } from "react";
import { buildBackup, downloadJson, mergeEntries, parseBackup } from "@/lib/backup";
import type { DailyEntry } from "@/lib/types";

type Props = {
  entries: DailyEntry[];
  onReplace: (entries: DailyEntry[]) => void;
};

type Status =
  | { kind: "idle" }
  | { kind: "success"; text: string }
  | { kind: "error"; text: string };

export default function DataActions({ entries, onReplace }: Props) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function flash(status: Status) {
    setStatus(status);
    setTimeout(() => setStatus({ kind: "idle" }), 3500);
  }

  function handleExport() {
    if (entries.length === 0) {
      flash({ kind: "error", text: "Nothing to export yet." });
      return;
    }
    const date = new Date().toISOString().slice(0, 10);
    downloadJson(`calldashboard-backup-${date}.json`, buildBackup(entries));
    flash({ kind: "success", text: `Exported ${entries.length} entries.` });
  }

  function handleImportClick() {
    fileRef.current?.click();
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const incoming = parseBackup(text);
      const mode = entries.length === 0
        ? "replace"
        : confirm(
            `Import ${incoming.length} entries?\n\n` +
              `OK = Merge with existing ${entries.length} (same dates get overwritten)\n` +
              `Cancel = Replace all existing data`,
          )
          ? "merge"
          : "replace";
      const next = mode === "merge" ? mergeEntries(entries, incoming) : incoming;
      onReplace(next);
      flash({
        kind: "success",
        text: `Imported ${incoming.length} entries (${mode}).`,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not read file.";
      flash({ kind: "error", text: msg });
    }
  }

  function handleClear() {
    if (entries.length === 0) return;
    if (!confirm(`Delete all ${entries.length} entries? This cannot be undone.`)) return;
    onReplace([]);
    flash({ kind: "success", text: "All entries cleared." });
  }

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          Backup
        </h3>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Export your data as JSON or import a previous backup.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {status.kind !== "idle" ? (
          <span
            className={`text-xs font-medium ${
              status.kind === "success"
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-rose-600 dark:text-rose-400"
            }`}
          >
            {status.text}
          </span>
        ) : null}

        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          type="button"
          onClick={handleImportClick}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          <UploadIcon /> Import
        </button>
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
        >
          <DownloadIcon /> Export
        </button>
        <button
          type="button"
          onClick={handleClear}
          disabled={entries.length === 0}
          className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-3 py-1.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50 disabled:opacity-40 disabled:hover:bg-transparent dark:text-rose-400 dark:hover:bg-rose-950/40"
        >
          Clear all
        </button>
      </div>
    </div>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function UploadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  );
}

