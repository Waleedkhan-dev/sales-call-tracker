"use client";

import { useState } from "react";
import { METRIC_LABELS, METRIC_ORDER, type DailyEntry, type MetricKey } from "@/lib/types";

type Props = {
  entries: DailyEntry[];
  onSave: (entry: DailyEntry) => void;
  onDelete: (date: string) => void;
};

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export default function HistoryTable({ entries, onSave, onDelete }: Props) {
  const [editingDate, setEditingDate] = useState<string | null>(null);
  const [draft, setDraft] = useState<DailyEntry | null>(null);

  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));

  function startEdit(entry: DailyEntry) {
    setEditingDate(entry.date);
    setDraft({ ...entry });
  }

  function cancelEdit() {
    setEditingDate(null);
    setDraft(null);
  }

  function commitEdit() {
    if (draft) onSave(draft);
    cancelEdit();
  }

  function updateField(key: MetricKey, raw: string) {
    if (!draft) return;
    const n = raw === "" ? 0 : Math.max(0, Math.floor(Number(raw) || 0));
    setDraft({ ...draft, [key]: n });
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-baseline justify-between border-b border-zinc-200 px-5 py-4 dark:border-zinc-800 sm:px-6">
        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
          History
        </h3>
        <span className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          {sorted.length} {sorted.length === 1 ? "entry" : "entries"}
        </span>
      </div>
      <div className="overflow-x-auto">
        {sorted.length === 0 ? (
          <div className="px-5 py-10 text-center text-sm text-zinc-500 dark:text-zinc-400 sm:px-6">
            No entries yet. Log your first day to see history here.
          </div>
        ) : (
          <table className="min-w-full divide-y divide-zinc-200 text-sm dark:divide-zinc-800">
            <thead className="bg-zinc-50/70 dark:bg-zinc-900/70">
              <tr>
                <th className="sticky left-0 z-10 bg-zinc-50/70 px-4 py-3 text-left font-medium text-zinc-600 dark:bg-zinc-900/70 dark:text-zinc-400">
                  Date
                </th>
                {METRIC_ORDER.map((key) => (
                  <th
                    key={key}
                    className="whitespace-nowrap px-3 py-3 text-right font-medium text-zinc-600 dark:text-zinc-400"
                  >
                    {METRIC_LABELS[key]}
                  </th>
                ))}
                <th className="px-4 py-3 text-right font-medium text-zinc-600 dark:text-zinc-400">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
              {sorted.map((entry) => {
                const isEditing = editingDate === entry.date;
                const row = isEditing && draft ? draft : entry;
                return (
                  <tr
                    key={entry.date}
                    className="transition hover:bg-zinc-50/60 dark:hover:bg-zinc-900/40"
                  >
                    <td className="sticky left-0 z-10 whitespace-nowrap bg-white px-4 py-3 font-medium text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
                      {formatDate(entry.date)}
                      <div className="text-xs font-normal text-zinc-500 dark:text-zinc-500">
                        {entry.date}
                      </div>
                    </td>
                    {METRIC_ORDER.map((key) => (
                      <td
                        key={key}
                        className="whitespace-nowrap px-3 py-3 text-right tabular-nums text-zinc-700 dark:text-zinc-300"
                      >
                        {isEditing ? (
                          <input
                            type="number"
                            min={0}
                            value={row[key] === 0 ? "" : row[key]}
                            placeholder="0"
                            onChange={(e) => updateField(key, e.target.value)}
                            className="w-20 rounded-md border border-zinc-300 bg-white px-2 py-1 text-right text-sm text-zinc-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:ring-indigo-900"
                          />
                        ) : (
                          row[key]
                        )}
                      </td>
                    ))}
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      {isEditing ? (
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={cancelEdit}
                            className="rounded-md border border-zinc-300 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={commitEdit}
                            className="rounded-md bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-indigo-500"
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => startEdit(entry)}
                            className="rounded-md border border-zinc-300 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`Delete entry for ${entry.date}?`)) {
                                onDelete(entry.date);
                              }
                            }}
                            className="rounded-md border border-transparent px-2.5 py-1 text-xs font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
