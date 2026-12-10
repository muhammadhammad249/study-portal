"use client";

import { useState } from "react";
import slotHistory from "@/data/slotHistory.json";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const AXIS_LABELS = [
  { hour: 0, label: "12am" },
  { hour: 3, label: "3am" },
  { hour: 6, label: "6am" },
  { hour: 9, label: "9am" },
  { hour: 12, label: "12pm" },
  { hour: 15, label: "3pm" },
  { hour: 18, label: "6pm" },
  { hour: 21, label: "9pm" },
];

function getHeatStyle(value, maxVal) {
  if (!value || value <= 0) {
    return {
      backgroundColor: "var(--heatmap-0)",
      color: "var(--text-muted)",
    };
  }
  const ratio = value / Math.max(maxVal, 1);
  if (ratio >= 0.65) {
    return {
      backgroundColor: "var(--heatmap-3)",
      color: "#FFFFFF",
    };
  }
  if (ratio >= 0.25) {
    return {
      backgroundColor: "var(--heatmap-2)",
      color: "#FFFFFF",
    };
  }
  return {
    backgroundColor: "var(--heatmap-1)",
    color: "var(--text-main)",
  };
}

export default function DataSection() {
  const centres = slotHistory.centres;
  const [selectedId, setSelectedId] = useState(centres[0].id);

  const selected =
    centres.find((c) => c.id === selectedId) || centres[0];

  const maxHourly = Math.max(...selected.hourly, 1);
  const maxDaily = Math.max(...selected.daily, 1);

  return (
    <section className="py-16 sm:py-20 bg-[var(--bg-card)] border-y border-[var(--border-soft)]">
      <div className="max-w-[1270px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="max-w-2xl space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent)]">
            OUR DATA
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)]">
            When slots have opened up.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
            Our AI is trained on historical slot data. Here is what that data
            looks like by time of day and day of week at some of the busiest
            centres.
          </p>
        </div>

        {/* Centre Filter Chips */}
        <div
          role="tablist"
          aria-label="Test centre historical data"
          className="flex flex-wrap gap-2"
        >
          {centres.map((centre) => {
            const active = centre.id === selected.id;
            return (
              <button
                key={centre.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(centre.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  active
                    ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                    : "bg-[var(--bg-page)] text-[var(--text-muted)] border-[var(--border-soft)] hover:text-[var(--text-main)]"
                }`}
              >
                {centre.name}
              </button>
            );
          })}
        </div>

        {/* Large Heatmap Card */}
        <div className="rounded-[20px] bg-[var(--bg-card-muted)] border border-[var(--border-soft)] p-5 sm:p-8 space-y-7">
          <div>
            <h3 className="font-display text-2xl font-semibold text-[var(--text-main)]">
              {selected.name}
            </h3>
            <p className="mt-1.5 text-sm text-[var(--text-muted)] leading-relaxed">
              {selected.totalSlots} slots recorded · usually about{" "}
              {selected.avgDaysAhead} days ahead · seen most on{" "}
              <strong className="font-semibold text-[var(--text-main)]">
                {selected.topDays}
              </strong>{" "}
              around{" "}
              <strong className="font-semibold text-[var(--text-main)]">
                {selected.topHours}
              </strong>
            </p>
          </div>

          {/* BY TIME OF DAY */}
          <div className="space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--text-muted)]">
              BY TIME OF DAY
            </p>
            <div className="overflow-x-auto pb-1">
              <div className="min-w-[640px]">
                <div className="grid grid-cols-24 gap-1">
                  {selected.hourly.map((count, hour) => {
                    const style = getHeatStyle(count, maxHourly);
                    return (
                      <div
                        key={hour}
                        title={`${hour}:00 — ${count} slots`}
                        style={style}
                        className="h-9 rounded-md flex items-center justify-center text-[11px] font-semibold transition-colors"
                      >
                        {count > 0 ? count : ""}
                      </div>
                    );
                  })}
                </div>
                <div className="grid grid-cols-24 gap-1 mt-1.5">
                  {Array.from({ length: 24 }, (_, h) => {
                    const axis = AXIS_LABELS.find((a) => a.hour === h);
                    return (
                      <span
                        key={h}
                        className="text-[10px] font-medium text-[var(--text-muted)] whitespace-nowrap"
                      >
                        {axis ? axis.label : ""}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* BY DAY OF WEEK */}
          <div className="space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--text-muted)]">
              BY DAY OF WEEK
            </p>
            <div className="grid grid-cols-7 gap-2 max-w-xl">
              {selected.daily.map((count, dayIdx) => {
                const style = getHeatStyle(count, maxDaily);
                return (
                  <div key={DAYS[dayIdx]} className="space-y-1 text-center">
                    <div
                      style={style}
                      title={`${DAYS[dayIdx]} — ${count} slots`}
                      className="h-10 rounded-lg flex items-center justify-center text-xs font-semibold transition-colors"
                    >
                      {count > 0 ? count : ""}
                    </div>
                    <span className="block text-[11px] font-medium text-[var(--text-muted)]">
                      {DAYS[dayIdx]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            {slotHistory.footnote}
          </p>
        </div>

        {/* Pale-green Full-Width Card */}
        <div className="rounded-[20px] bg-[var(--accent-tint)] border border-[var(--accent)]/15 p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-5">
          <div className="w-11 h-11 rounded-full bg-[var(--accent)] text-white flex items-center justify-center shrink-0">
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z" />
            </svg>
          </div>
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--accent-tint-text)]">
              POWERED BY THIS DATA
            </p>
            <h3 className="font-display text-2xl font-semibold text-[var(--text-main)]">
              AI slot prediction
            </h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-3xl">
              Our AI is trained on historical slot data to predict when slots
              are likely to open at your centres. When it predicts one, we alert
              you, and you book it yourself. Predictions are estimates, not
              guarantees.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
