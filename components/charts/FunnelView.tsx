"use client";

import type { DailyEntry } from "@/lib/types";
import { formatPct, rate } from "@/lib/metrics";

type Props = {
  scope: "Today" | "This week" | "All time";
  entry: DailyEntry;
};

const STAGES: { key: keyof DailyEntry; label: string; color: string }[] = [
  { key: "callsMade", label: "Calls Made", color: "bg-indigo-500" },
  { key: "conversations", label: "Conversations", color: "bg-sky-500" },
  { key: "interested", label: "Interested", color: "bg-teal-500" },
  { key: "bookedCalls", label: "Booked", color: "bg-emerald-500" },
  { key: "closedWon", label: "Closed Won", color: "bg-green-600" },
];

export default function FunnelView({ scope, entry }: Props) {
  const top = Number(entry[STAGES[0].key]) || 0;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-6">
      <div className="flex items-baseline justify-between">
        <div>
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            Pipeline funnel
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Calls → Conversations → Interested → Booked → Closed
          </p>
        </div>
        <span className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          {scope}
        </span>
      </div>

      {top === 0 ? (
        <div className="mt-6 flex h-48 items-center justify-center text-sm text-zinc-500 dark:text-zinc-400">
          No data yet — log some calls to see the funnel.
        </div>
      ) : (
        <div className="mt-5 space-y-2">
          {STAGES.map((stage, idx) => {
            const value = Number(entry[stage.key]) || 0;
            const width = top === 0 ? 0 : (value / top) * 100;
            const prev = idx === 0 ? null : Number(entry[STAGES[idx - 1].key]) || 0;
            const conversion = prev === null ? null : rate(value, prev);
            return (
              <div key={stage.key}>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-medium text-zinc-700 dark:text-zinc-300">
                    {stage.label}
                  </span>
                  <span className="tabular-nums text-zinc-600 dark:text-zinc-400">
                    <span className="font-semibold text-zinc-900 dark:text-zinc-50">
                      {value}
                    </span>
                    {conversion !== null ? (
                      <span className="ml-2 text-xs text-zinc-500">
                        {formatPct(conversion)} of prev
                      </span>
                    ) : null}
                  </span>
                </div>
                <div className="mt-1.5 h-8 overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800">
                  <div
                    className={`flex h-full items-center justify-end ${stage.color} px-3 text-xs font-semibold text-white transition-all`}
                    style={{ width: `${Math.max(2, width).toFixed(1)}%` }}
                  >
                    {width >= 12 ? `${value}` : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
