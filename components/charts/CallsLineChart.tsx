"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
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

export default function CallsLineChart({ entries }: Props) {
  const data = [...entries]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((e) => ({
      date: shortDate(e.date),
      fullDate: e.date,
      calls: e.callsMade,
      conversations: e.conversations,
    }));

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-6">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
          Calls over time
        </h3>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Daily calls made vs. conversations
        </p>
      </div>
      {data.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-zinc-200 dark:text-zinc-800" />
              <XAxis
                dataKey="date"
                stroke="currentColor"
                className="text-xs text-zinc-500"
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="currentColor"
                className="text-xs text-zinc-500"
                tickLine={false}
                axisLine={false}
                allowDecimals={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "0.75rem",
                  border: "1px solid rgb(228 228 231)",
                  fontSize: "0.8125rem",
                }}
                labelFormatter={(label, payload) => {
                  const full = payload?.[0]?.payload?.fullDate;
                  return full ?? label;
                }}
              />
              <Line
                type="monotone"
                dataKey="calls"
                name="Calls Made"
                stroke="#6366f1"
                strokeWidth={2.5}
                dot={{ r: 3, strokeWidth: 0, fill: "#6366f1" }}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="conversations"
                name="Conversations"
                stroke="#0ea5e9"
                strokeWidth={2}
                strokeDasharray="4 4"
                dot={{ r: 2.5, strokeWidth: 0, fill: "#0ea5e9" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex h-64 items-center justify-center text-sm text-zinc-500 dark:text-zinc-400">
      No data yet — add an entry to see the trend.
    </div>
  );
}
