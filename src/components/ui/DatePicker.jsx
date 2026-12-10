"use client";

import { useState, useEffect, useRef } from "react";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function toYMD(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseYMD(str) {
  if (!str) return null;
  const [y, m, d] = str.split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

function formatDisplayDate(str) {
  const d = parseYMD(str);
  if (!d) return "Select date";
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function DatePicker({
  id,
  label,
  value,
  onChange,
  minDate,
  maxDate,
  error,
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedDate = parseYMD(value) || new Date();
  const [viewYear, setViewYear] = useState(selectedDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(selectedDate.getMonth());

  const today = new Date();
  const todayYMD = toYMD(today);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  const handleOpenToggle = () => {
    if (!open) {
      const base = parseYMD(value) || new Date();
      setViewYear(base.getFullYear());
      setViewMonth(base.getMonth());
    }
    setOpen((prev) => !prev);
  };

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const isDisabledDay = (ymd) => {
    if (minDate && ymd < minDate) return true;
    if (maxDate && ymd > maxDate) return true;
    return false;
  };

  return (
    <div className="relative" ref={containerRef}>
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-[#3A3E3A] mb-1.5"
      >
        {label}
      </label>

      <button
        id={id}
        type="button"
        onClick={handleOpenToggle}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`w-full h-11 px-3 rounded-xl bg-white border text-left text-sm flex items-center justify-between transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14573F] ${
          error
            ? "border-rose-400 text-rose-700"
            : open
            ? "border-[#14573F] ring-1 ring-[#14573F]"
            : "border-[#DDD8CE] hover:border-[#BEB8AC] text-[#181A18]"
        }`}
      >
        <span className="font-medium truncate">{formatDisplayDate(value)}</span>
        <svg
          className="w-4 h-4 text-[#5C615C] shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={`${label} calendar`}
          className="absolute left-0 right-0 sm:w-72 mt-1.5 p-3 rounded-2xl bg-white border border-[#E5E1D8] shadow-xl z-50 animate-modal-pop"
        >
          {/* Month / Year Header */}
          <div className="flex items-center justify-between mb-2.5">
            <button
              type="button"
              onClick={handlePrevMonth}
              aria-label="Previous month"
              className="w-7 h-7 rounded-lg hover:bg-[#F2EFE8] text-[#3A3E3A] flex items-center justify-center cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <span className="text-xs font-bold text-[#181A18]">
              {MONTHS[viewMonth]} {viewYear}
            </span>

            <button
              type="button"
              onClick={handleNextMonth}
              aria-label="Next month"
              className="w-7 h-7 rounded-lg hover:bg-[#F2EFE8] text-[#3A3E3A] flex items-center justify-center cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>

          {/* Su-Sa Header */}
          <div className="grid grid-cols-7 gap-1 mb-1">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="text-center text-[11px] font-semibold text-[#6F746F] py-1"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDayOfMonth }, (_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const dayNum = i + 1;
              const cellDate = new Date(viewYear, viewMonth, dayNum);
              const ymd = toYMD(cellDate);
              const disabled = isDisabledDay(ymd);
              const isSelected = value === ymd;
              const isToday = ymd === todayYMD;

              return (
                <button
                  key={ymd}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    onChange(ymd);
                    setOpen(false);
                  }}
                  aria-label={`${dayNum} ${MONTHS[viewMonth]} ${viewYear}`}
                  aria-pressed={isSelected}
                  className={`h-8 w-full rounded-lg text-xs font-medium transition-colors flex items-center justify-center ${
                    isSelected
                      ? "bg-[#14573F] text-white font-semibold"
                      : disabled
                      ? "text-[#C7C2B8] cursor-not-allowed"
                      : isToday
                      ? "bg-[#E6EFE9] text-[#14573F] font-bold ring-1 ring-[#14573F]/40 hover:bg-[#D5E6DC] cursor-pointer"
                      : "text-[#181A18] hover:bg-[#F2EFE8] cursor-pointer"
                  }`}
                >
                  {dayNum}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {error && <p className="mt-1 text-xs text-rose-600">{error}</p>}
    </div>
  );
}
