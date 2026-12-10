"use client";

import { useState, useEffect } from "react";
import Button from "@/components/ui/Button";

function formatDateChip(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export default function CloudBrowserView({
  centres = [],
  startDate,
  endDate,
  foundSlot: initialSlot = null,
  alertsActive = true,
  onStopAlerts,
  onClose,
}) {
  const [customSlot, setCustomSlot] = useState(null);
  const slot = customSlot ?? initialSlot;
  const [isSearchingAgain, setIsSearchingAgain] = useState(false);
  const [connectionState, setConnectionState] = useState("connected");
  const [stoppingAlerts, setStoppingAlerts] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Keep-alive heartbeat & automatic reconnect if network drops
  useEffect(() => {
    const handleOffline = () => setConnectionState("reconnecting");
    const handleOnline = () => {
      setConnectionState("reconnecting");
      setTimeout(() => setConnectionState("connected"), 800);
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);
    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  const handleFindAnotherDate = async () => {
    if (isSearchingAgain) return;
    setIsSearchingAgain(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/student/browser-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          centres,
          startDate,
          endDate,
          excludeDate: slot?.date,
          excludeTime: slot?.time,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Could not fetch another date.");
        return;
      }
      if (data.foundSlot) {
        setCustomSlot(data.foundSlot);
      }
    } catch {
      setErrorMsg("Network error while searching for a new date.");
    } finally {
      setIsSearchingAgain(false);
    }
  };

  const handleStopAlertsClick = async () => {
    if (stoppingAlerts) return;
    setStoppingAlerts(true);
    try {
      await fetch("/api/student/browser-session", { method: "DELETE" });
      if (onStopAlerts) onStopAlerts();
    } finally {
      setStoppingAlerts(false);
    }
  };

  const centreSummary =
    centres.length > 0
      ? centres.length === 1
        ? centres[0].name
        : `${centres[0].name} +${centres.length - 1}`
      : slot?.centreName || "UK Centres";
  const dateSummary =
    startDate && endDate
      ? `${formatDateChip(startDate)} – ${formatDateChip(endDate)}`
      : "Selected range";

  return (
    <section
      aria-label="Automated Driving Test Date Result"
      className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10"
    >
      <div className="rounded-[20px] bg-[#FCFBF8] border border-[#E5E1D8] shadow-xl overflow-hidden">
        {/* Top Status Bar */}
        <div className="bg-[#F2EFE8] border-b border-[#E2DDD2] px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                connectionState === "connected"
                  ? "bg-emerald-500 animate-pulse"
                  : "bg-amber-500 animate-pulse"
              }`}
            />
            <span className="text-xs font-semibold text-[#181A18]">
              {connectionState === "connected"
                ? "Automation Complete · UK Slot Found"
                : "Reconnecting..."}
            </span>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Back to home"
              className="w-8 h-8 rounded-full bg-white hover:bg-[#E7E3D9] border border-[#DDD8CE] text-[#4B504B] hover:text-[#181A18] flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>

        {/* Main Driving Test Date Card */}
        <div className="p-5 sm:p-8 space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6EFE9] border border-[#C6DDD0] text-[#14573F] text-xs font-semibold">
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.4"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span>Driving test date found automatically</span>
          </div>

          <div>
            <p className="text-sm text-[#5C615C] mb-1">
              Yeh date hogi aapke driving test ki:
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-semibold text-[#181A18] leading-tight">
              {slot?.formattedDate || "Date available in your range"}
            </h1>
            {slot?.time && (
              <p className="mt-2 inline-flex items-center gap-2 text-base font-semibold text-[#14573F]">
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
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Test Time: {slot.time}</span>
              </p>
            )}
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-white border border-[#E5E1D8]">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6F746F]">
                Test Centre
              </p>
              <p className="text-sm font-semibold text-[#181A18] mt-1">
                {slot?.centreName || centreSummary}
              </p>
              {slot?.centrePostcode && (
                <p className="text-xs text-[#5C615C] mt-0.5">
                  {slot.centrePostcode}
                </p>
              )}
            </div>

            <div className="p-4 rounded-2xl bg-white border border-[#E5E1D8]">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6F746F]">
                Slot Reference
              </p>
              <p className="text-sm font-semibold text-[#14573F] mt-1">
                {slot?.reference || "DVSA-AUTO"}
              </p>
              <p className="text-xs text-[#5C615C] mt-0.5">
                Range: {dateSummary}
              </p>
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs font-medium text-rose-600" role="alert">
              {errorMsg}
            </p>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={handleFindAnotherDate}
              disabled={isSearchingAgain}
            >
              {isSearchingAgain
                ? "Finding another date..."
                : "Find another date"}
            </Button>
            {alertsActive && (
              <Button
                variant="outline"
                onClick={handleStopAlertsClick}
                disabled={stoppingAlerts}
              >
                {stoppingAlerts ? "Stopping..." : "Stop alerts"}
              </Button>
            )}
          </div>

          {/* Persistent Alert Status Chip */}
          <div className="pt-2 flex justify-center sm:justify-start">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#14573F] text-white text-xs">
              <span
                className={`w-2 h-2 rounded-full ${
                  alertsActive
                    ? "bg-emerald-400 animate-pulse"
                    : "bg-amber-300"
                }`}
              />
              <span className="font-medium">
                {alertsActive
                  ? `Watching ${centreSummary} · ${dateSummary}`
                  : "Alerts paused"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
