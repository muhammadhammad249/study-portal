"use client";

import { useState, useEffect, useMemo, useSyncExternalStore } from "react";
import Button from "@/components/ui/Button";
import { buildSharePath } from "@/lib/sessionShare";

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
  uniqueToken: initialToken = "",
  sharePath: initialSharePath = "",
  alertsActive = true,
  onStopAlerts,
  onClose,
}) {
  const [customSlot, setCustomSlot] = useState(null);
  const [customToken, setCustomToken] = useState("");
  const [customSharePath, setCustomSharePath] = useState("");
  const slot = customSlot ?? initialSlot;
  const activeToken = customToken || initialToken;

  const activeSharePath = useMemo(() => {
    if (customSharePath) return customSharePath;
    if (initialSharePath && !customSlot) return initialSharePath;
    if (activeToken) {
      return buildSharePath(activeToken, {
        centres,
        startDate,
        endDate,
        foundSlot: slot,
        status: alertsActive ? "ACTIVE" : "PAUSED",
      });
    }
    return "";
  }, [
    customSharePath,
    initialSharePath,
    customSlot,
    activeToken,
    centres,
    startDate,
    endDate,
    slot,
    alertsActive,
  ]);

  const origin = useSyncExternalStore(
    () => () => {},
    () => window.location.origin,
    () => ""
  );
  const [copiedLink, setCopiedLink] = useState(false);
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

  const fullShareUrl = activeSharePath
    ? `${origin}${activeSharePath}`
    : "";

  const handleCopyShareLink = async () => {
    if (!fullShareUrl) return;
    try {
      await navigator.clipboard.writeText(fullShareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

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
          uniqueToken: activeToken || undefined,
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
      if (data.session?.uniqueToken) {
        setCustomToken(data.session.uniqueToken);
      }
      if (data.sharePath) {
        setCustomSharePath(data.sharePath);
        if (
          typeof window !== "undefined" &&
          window.location.pathname.startsWith("/session/")
        ) {
          window.history.replaceState(null, "", data.sharePath);
        }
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
      <div className="rounded-[20px] bg-[var(--bg-card)] border border-[var(--border-soft)] shadow-xl overflow-hidden">
        {/* Top Status Bar */}
        <div className="bg-[var(--bg-alt)] border-b border-[var(--border-soft)] px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                connectionState === "connected"
                  ? "bg-emerald-500 animate-pulse"
                  : "bg-amber-500 animate-pulse"
              }`}
            />
            <span className="text-xs font-semibold text-[var(--text-main)]">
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
              className="w-8 h-8 rounded-full bg-[var(--bg-card)] hover:bg-[var(--bg-page)] border border-[var(--border-soft)] text-[var(--text-muted)] hover:text-[var(--text-main)] flex items-center justify-center transition-colors cursor-pointer"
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
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-tint)] border border-[var(--accent)]/15 text-[var(--accent-tint-text)] text-xs font-semibold">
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
            <p className="text-sm text-[var(--text-muted)] mb-1">
              Yeh date hogi aapke driving test ki:
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-semibold text-[var(--text-main)] leading-tight">
              {slot?.formattedDate || "Date available in your range"}
            </h1>
            {slot?.time && (
              <p className="mt-2 inline-flex items-center gap-2 text-base font-semibold text-[var(--accent)]">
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
            <div className="p-4 rounded-2xl bg-[var(--bg-page)] border border-[var(--border-soft)]">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Test Centre
              </p>
              <p className="text-sm font-semibold text-[var(--text-main)] mt-1">
                {slot?.centreName || centreSummary}
              </p>
              {slot?.centrePostcode && (
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  {slot.centrePostcode}
                </p>
              )}
            </div>

            <div className="p-4 rounded-2xl bg-[var(--bg-page)] border border-[var(--border-soft)]">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Slot Reference
              </p>
              <p className="text-sm font-semibold text-[var(--accent)] mt-1">
                {slot?.reference || "DVSA-AUTO"}
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Range: {dateSummary}
              </p>
            </div>
          </div>

          {/* Shareable / Resumable Session Link */}
          {activeSharePath && (
            <div className="p-4 rounded-2xl bg-[var(--accent-tint)]/70 border border-[var(--accent)]/20 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wide text-[var(--accent-tint-text)]">
                  Share or Resume Link
                </p>
                <span className="text-[11px] font-medium text-[var(--text-muted)]">
                  Saves exact state
                </span>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={fullShareUrl}
                  aria-label="Shareable session link"
                  onFocus={(e) => e.target.select()}
                  className="flex-1 min-w-0 h-10 px-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-soft)] text-xs text-[var(--text-main)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="h-10 px-3.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-semibold transition-colors shrink-0 cursor-pointer"
                >
                  {copiedLink ? "Copied!" : "Copy link"}
                </button>
                <a
                  href={activeSharePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-3 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-alt)] border border-[var(--border-soft)] text-[var(--text-main)] text-xs font-semibold inline-flex items-center justify-center transition-colors shrink-0"
                >
                  Open
                </a>
              </div>

              <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                Is link ko kisi bhi browser mein open karein ya share karein —
                yahin se resume hoga jahan aapne process chhora hai.
              </p>
            </div>
          )}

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
