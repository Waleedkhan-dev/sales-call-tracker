"use client";

import { useEffect, useMemo, useState } from "react";
import { METRIC_LABELS, METRIC_ORDER, emptyEntry, type DailyEntry, type MetricKey } from "@/lib/types";
import { todayIso } from "@/lib/metrics";

type Props = {
  entries: DailyEntry[];
  onSave: (entry: DailyEntry) => void;
};

export default function DailyInput({ entries, onSave }: Props) {
  const [date, setDate] = useState<string>(todayIso());
  const [values, setValues] = useState<DailyEntry>(emptyEntry(todayIso()));
  const [justSaved, setJustSaved] = useState(false);

  const existing = useMemo(
    () => entries.find((e) => e.date === date),
    [entries, date],
  );

  useEffect(() => {
    setValues(existing ?? emptyEntry(date));
  }, [date, existing]);

  function updateField(key: MetricKey, raw: string) {
    const n = raw === "" ? 0 : Math.max(0, Math.floor(Number(raw) || 0));
    setValues((prev) => ({ ...prev, [key]: n }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSave({ ...values, id: date, date });
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1800);
  }

  function handleReset() {
    setValues(emptyEntry(date));
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Daily entry
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Log today&apos;s outreach. Pick a past date to edit history.
          </p>
        </div>
        <label className="flex flex-col text-sm text-zinc-600 dark:text-zinc-400">
          <span className="mb-1 font-medium">Date</span>
          <input
            type="date"
            value={date}
            max={todayIso()}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:ring-indigo-900"
          />
        </label>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {METRIC_ORDER.map((key) => (
          <label key={key} className="flex flex-col">
            <span className="mb-1 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              {METRIC_LABELS[key]}
            </span>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              value={values[key] === 0 ? "" : values[key]}
              placeholder="0"
              onChange={(e) => updateField(key, e.target.value)}
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base font-medium text-zinc-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:ring-indigo-900"
            />
          </label>
        ))}
      </div>

      <div className="mt-5 flex flex-col-reverse items-stretch gap-2 sm:flex-row sm:items-center sm:justify-end">
        {justSaved ? (
          <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
            Saved
          </span>
        ) : null}
        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          Reset
        </button>
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        >
          {existing ? "Update entry" : "Save entry"}
        </button>
      </div>
    </form>
  );
}
