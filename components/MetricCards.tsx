"use client";

import { METRIC_LABELS, METRIC_ORDER, type DailyEntry, type MetricKey } from "@/lib/types";

type Props = {
  daily: DailyEntry;
  weekly: DailyEntry;
};

const ACCENT: Record<MetricKey, string> = {
  callsMade: "from-indigo-500/10 to-indigo-500/0 text-indigo-600 dark:text-indigo-300",
  conversations: "from-sky-500/10 to-sky-500/0 text-sky-600 dark:text-sky-300",
  fullPitch: "from-violet-500/10 to-violet-500/0 text-violet-600 dark:text-violet-300",
  interested: "from-emerald-500/10 to-emerald-500/0 text-emerald-600 dark:text-emerald-300",
  notInterested: "from-rose-500/10 to-rose-500/0 text-rose-600 dark:text-rose-300",
  bookedCalls: "from-teal-500/10 to-teal-500/0 text-teal-600 dark:text-teal-300",
  followUps: "from-amber-500/10 to-amber-500/0 text-amber-600 dark:text-amber-300",
  closedWon: "from-green-500/10 to-green-500/0 text-green-600 dark:text-green-300",
  closedLost: "from-red-500/10 to-red-500/0 text-red-600 dark:text-red-300",
  nurture: "from-fuchsia-500/10 to-fuchsia-500/0 text-fuchsia-600 dark:text-fuchsia-300",
};

export default function MetricCards({ daily, weekly }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {METRIC_ORDER.map((key) => (
        <div
          key={key}
          className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${ACCENT[key]}`}
            aria-hidden
          />
          <div className="relative">
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              {METRIC_LABELS[key]}
            </p>
            <p className="mt-2 text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
              {daily[key]}
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-medium text-zinc-700 dark:text-zinc-300">
                {weekly[key]}
              </span>{" "}
              this week
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
