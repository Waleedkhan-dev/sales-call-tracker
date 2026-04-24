"use client";

import { conversionRates, formatPct } from "@/lib/metrics";
import type { DailyEntry } from "@/lib/types";

type Row = {
  label: string;
  pct: number;
  numerator: number;
  denominator: number;
  color: string;
};

type Props = {
  scope: "Today" | "This week";
  entry: DailyEntry;
};

export default function ConversionRates({ scope, entry }: Props) {
  const rates = conversionRates(entry);
  const rows: Row[] = [
    {
      label: "Calls → Conversations",
      pct: rates.callsToConversations,
      numerator: entry.conversations,
      denominator: entry.callsMade,
      color: "bg-indigo-500",
    },
    {
      label: "Conversations → Interested",
      pct: rates.conversationsToInterested,
      numerator: entry.interested,
      denominator: entry.conversations,
      color: "bg-sky-500",
    },
    {
      label: "Interested → Booked",
      pct: rates.interestedToBooked,
      numerator: entry.bookedCalls,
      denominator: entry.interested,
      color: "bg-teal-500",
    },
    {
      label: "Booked → Closed Won",
      pct: rates.bookedToClosedWon,
      numerator: entry.closedWon,
      denominator: entry.bookedCalls,
      color: "bg-emerald-500",
    },
  ];

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-6">
      <div className="flex items-baseline justify-between">
        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
          Conversion rates
        </h3>
        <span className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          {scope}
        </span>
      </div>
      <div className="mt-4 space-y-4">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-medium text-zinc-700 dark:text-zinc-300">
                {row.label}
              </span>
              <span className="tabular-nums text-zinc-600 dark:text-zinc-400">
                <span className="font-semibold text-zinc-900 dark:text-zinc-50">
                  {formatPct(row.pct)}
                </span>{" "}
                <span className="text-xs">
                  ({row.numerator}/{row.denominator})
                </span>
              </span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div
                className={`h-full ${row.color} transition-all`}
                style={{ width: `${Math.min(100, row.pct).toFixed(1)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
