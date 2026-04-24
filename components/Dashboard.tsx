"use client";

import { useEffect, useMemo, useState } from "react";
import DailyInput from "./DailyInput";
import MetricCards from "./MetricCards";
import ConversionRates from "./ConversionRates";
import HistoryTable from "./HistoryTable";
import CallsLineChart from "./charts/CallsLineChart";
import InterestBarChart from "./charts/InterestBarChart";
import FunnelView from "./charts/FunnelView";
import ThemeToggle from "./ThemeToggle";
import DataActions from "./DataActions";
import { loadEntries, saveEntries, upsertEntry, removeEntry } from "@/lib/storage";
import {
  entriesInLastDays,
  entriesThisWeek,
  sumEntries,
  todayIso,
} from "@/lib/metrics";
import { emptyEntry, type DailyEntry } from "@/lib/types";

type Scope = "today" | "week" | "all";

export default function Dashboard() {
  const [entries, setEntries] = useState<DailyEntry[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [scope, setScope] = useState<Scope>("today");

  useEffect(() => {
    setEntries(loadEntries());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) saveEntries(entries);
  }, [entries, loaded]);

  function handleSave(entry: DailyEntry) {
    setEntries((prev) => upsertEntry(prev, entry));
  }

  function handleDelete(date: string) {
    setEntries((prev) => removeEntry(prev, date));
  }

  const today = todayIso();
  const todayEntry = useMemo(
    () => entries.find((e) => e.date === today) ?? emptyEntry(today),
    [entries, today],
  );

  const weeklyEntries = useMemo(() => entriesThisWeek(entries), [entries]);
  const weeklyTotals = useMemo(() => sumEntries(weeklyEntries), [weeklyEntries]);
  const allTimeTotals = useMemo(() => sumEntries(entries), [entries]);

  const chartEntries = useMemo(() => entriesInLastDays(entries, 14), [entries]);

  const funnelEntry =
    scope === "today" ? todayEntry : scope === "week" ? weeklyTotals : allTimeTotals;
  const funnelLabel =
    scope === "today" ? "Today" : scope === "week" ? "This week" : "All time";
  const conversionScope: "Today" | "This week" = scope === "today" ? "Today" : "This week";
  const conversionEntry = scope === "today" ? todayEntry : weeklyTotals;

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="border-b border-zinc-200 bg-white/70 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white shadow-sm">
              SC
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight">
                Sales Call Tracker
              </h1>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Daily outreach, pipeline, and conversion
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ScopeTabs scope={scope} onChange={setScope} />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <DailyInput entries={entries} onSave={handleSave} />

        <section>
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
              {scope === "today" ? "Today's stats" : scope === "week" ? "This week's stats" : "All-time totals"}
            </h2>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Weekly totals shown below each card
            </span>
          </div>
          <MetricCards
            daily={scope === "today" ? todayEntry : scope === "week" ? weeklyTotals : allTimeTotals}
            weekly={weeklyTotals}
          />
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <ConversionRates scope={conversionScope} entry={conversionEntry} />
          <FunnelView scope={funnelLabel} entry={funnelEntry} />
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <CallsLineChart entries={chartEntries} />
          <InterestBarChart entries={chartEntries} />
        </section>

        <DataActions entries={entries} onReplace={setEntries} />

        <section>
          <HistoryTable
            entries={entries}
            onSave={handleSave}
            onDelete={handleDelete}
          />
        </section>

        <footer className="pb-4 pt-2 text-center text-xs text-zinc-500 dark:text-zinc-500">
          Data is stored locally in your browser.
        </footer>
      </main>
    </div>
  );
}

function ScopeTabs({
  scope,
  onChange,
}: {
  scope: Scope;
  onChange: (s: Scope) => void;
}) {
  const tabs: { id: Scope; label: string }[] = [
    { id: "today", label: "Today" },
    { id: "week", label: "This week" },
    { id: "all", label: "All time" },
  ];
  return (
    <div className="inline-flex rounded-xl border border-zinc-200 bg-white p-1 text-sm shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      {tabs.map((tab) => {
        const active = scope === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`rounded-lg px-3 py-1.5 font-medium transition ${
              active
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
