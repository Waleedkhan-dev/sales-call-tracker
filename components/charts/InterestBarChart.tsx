"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DailyEntry } from "@/lib/types";

type Props = {
  entries: DailyEntry[];
};

function shortDate(iso: string): string {
  const [, m, d] = iso.split("-").map(Number);
  return `${m}/${d}`;
}

export default function InterestBarChart({ entries }: Props) {
  const data = [...entries]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((e) => ({
      date: shortDate(e.date),
      fullDate: e.date,
      Interested: e.interested,
      "Not Interested": e.notInterested,
    }));

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-6">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
          Interested vs Not Interested
        </h3>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Daily sentiment split
        </p>
      </div>
      {data.length === 0 ? (
        <div className="flex h-64 items-center justify-center text-sm text-zinc-500 dark:text-zinc-400">
          No data yet — add an entry to see the split.
        </div>
      ) : (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-zinc-200 dark:text-zinc-800" />
              <XAxis dataKey="date" tickLine={false} axisLine={false} className="text-xs text-zinc-500" />
              <YAxis tickLine={false} axisLine={false} allowDecimals={false} className="text-xs text-zinc-500" />
              <Tooltip
                contentStyle={{
                  borderRadius: "0.75rem",
                  border: "1px solid rgb(228 228 231)",
                  fontSize: "0.8125rem",
                }}
                labelFormatter={(label, payload) => payload?.[0]?.payload?.fullDate ?? label}
              />
              <Legend wrapperStyle={{ fontSize: "0.8125rem" }} />
              <Bar dataKey="Interested" fill="#10b981" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Not Interested" fill="#f43f5e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
