"use client";

import { useState, useEffect } from "react";

const TEST_TYPES = [
  {
    id: "car",
    title: "Car (manual and auto)",
    desc: "Book a practical driving test for a car.",
  },
  {
    id: "motorcycle",
    title: "Motorcycles",
    desc: "Module 1 (off-road) and Module 2 (on-road) tests.",
  },
  {
    id: "lorry",
    title: "Lorries",
    desc: "LGV / HGV practical driving tests.",
  },
  {
    id: "bus",
    title: "Buses and coaches",
    desc: "PCV practical driving tests.",
  },
  {
    id: "adi",
    title: "Driving instructor and other",
    desc: "ADI part 2, ADI part 3, and tractor or specialist tests.",
  },
];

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
  alertsActive = true,
  onStopAlerts,
  onClose,
}) {
  const [history, setHistory] = useState([
    "https://driverpracticaltest.dvsa.gov.uk/application",
  ]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [urlInput, setUrlInput] = useState(
    "https://driverpracticaltest.dvsa.gov.uk/application"
  );
  const [cookieChoice, setCookieChoice] = useState(null); // null | 'accepted' | 'rejected' | 'preferences'
  const [selectedTestType, setSelectedTestType] = useState(null);
  const [isReloading, setIsReloading] = useState(false);
  const [connectionState, setConnectionState] = useState("connected"); // 'connected' | 'reconnecting'
  const [stoppingAlerts, setStoppingAlerts] = useState(false);

  // Keep-alive heartbeat & automatic reconnect simulation if dropped
  useEffect(() => {
    const interval = setInterval(() => {
      if (typeof navigator !== "undefined" && !navigator.onLine) {
        setConnectionState("reconnecting");
      } else {
        setConnectionState("connected");
      }
    }, 5000);

    const handleOffline = () => setConnectionState("reconnecting");
    const handleOnline = () => {
      setConnectionState("reconnecting");
      setTimeout(() => setConnectionState("connected"), 900);
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);
    return () => {
      clearInterval(interval);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < history.length - 1;

  const navigateTo = (url) => {
    const nextHistory = history.slice(0, historyIndex + 1);
    nextHistory.push(url);
    setHistory(nextHistory);
    setHistoryIndex(nextHistory.length - 1);
    setUrlInput(url);
  };

  const handleBack = () => {
    if (!canGoBack) return;
    const nextIdx = historyIndex - 1;
    setHistoryIndex(nextIdx);
    setUrlInput(history[nextIdx]);
    if (nextIdx === 0) setSelectedTestType(null);
  };

  const handleForward = () => {
    if (!canGoForward) return;
    const nextIdx = historyIndex + 1;
    setHistoryIndex(nextIdx);
    setUrlInput(history[nextIdx]);
  };

  const handleReload = () => {
    setIsReloading(true);
    setTimeout(() => setIsReloading(false), 450);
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
      : "UK Centres";
  const dateSummary =
    startDate && endDate
      ? `${formatDateChip(startDate)} – ${formatDateChip(endDate)}`
      : "Flexible dates";

  return (
    <section
      aria-label="Embedded Cloud Browser"
      className="max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6"
    >
      <div className="rounded-[20px] bg-white border border-[#DDD8CE] shadow-xl overflow-hidden flex flex-col">
        {/* Mini Browser Address Bar */}
        <div className="bg-[#F2EFE8] border-b border-[#E2DDD2] px-3 py-2.5 flex items-center gap-2">
          {/* Navigation Controls */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handleBack}
              disabled={!canGoBack}
              aria-label="Browser back"
              className="w-8 h-8 rounded-lg hover:bg-[#E5E0D5] disabled:opacity-35 disabled:cursor-not-allowed text-[#181A18] flex items-center justify-center transition-colors cursor-pointer"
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={handleForward}
              disabled={!canGoForward}
              aria-label="Browser forward"
              className="w-8 h-8 rounded-lg hover:bg-[#E5E0D5] disabled:opacity-35 disabled:cursor-not-allowed text-[#181A18] flex items-center justify-center transition-colors cursor-pointer"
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={handleReload}
              aria-label="Reload page"
              className="w-8 h-8 rounded-lg hover:bg-[#E5E0D5] text-[#181A18] flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg
                className={`w-4 h-4 ${isReloading ? "animate-spin" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.1"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </button>
          </div>

          {/* URL Field */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigateTo(urlInput);
            }}
            className="flex-1 min-w-0"
          >
            <div className="flex items-center gap-2 h-8 px-3 rounded-lg bg-white border border-[#DDD8CE] text-xs text-[#3A3E3A]">
              <svg
                className="w-3.5 h-3.5 text-[#14573F] shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                aria-label="Browser address bar"
                className="w-full bg-transparent focus:outline-none text-xs text-[#181A18] truncate"
              />
              <span
                className={`hidden sm:inline-flex items-center gap-1 text-[10px] font-semibold shrink-0 px-1.5 py-0.5 rounded ${
                  connectionState === "connected"
                    ? "bg-[#E6EFE9] text-[#14573F]"
                    : "bg-[#FFF8DC] text-[#8A5300]"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    connectionState === "connected"
                      ? "bg-[#14573F]"
                      : "bg-amber-500 animate-pulse"
                  }`}
                />
                {connectionState === "connected"
                  ? "Live UK"
                  : "Reconnecting..."}
              </span>
            </div>
          </form>

          {/* Close Browser View */}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close cloud browser"
              className="w-8 h-8 rounded-lg hover:bg-[#E5E0D5] text-[#4B504B] hover:text-[#181A18] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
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

        {/* Embedded GOV.UK "Book your driving test" Viewport */}
        <div
          className={`relative bg-white text-[#0b0c0c] min-h-[540px] transition-opacity duration-200 ${
            isReloading ? "opacity-50" : "opacity-100"
          }`}
        >
          {/* GOV.UK Cookie Banner */}
          {cookieChoice === null && (
            <div className="bg-[#f3f2f1] border-b border-[#b1b4b6] px-4 sm:px-8 py-4">
              <div className="max-w-3xl mx-auto">
                <h3 className="text-base font-bold text-[#0b0c0c] mb-1.5">
                  Tell us whether you accept cookies
                </h3>
                <p className="text-sm text-[#0b0c0c] mb-3 leading-relaxed">
                  We use{" "}
                  <span className="underline text-[#1d70b8]">
                    cookies to collect information
                  </span>{" "}
                  about how you use GOV.UK. We use this information to make the
                  website work as well as possible and improve government
                  services.
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setCookieChoice("accepted")}
                    className="px-3.5 py-2 bg-[#00703c] hover:bg-[#005a30] text-white text-sm font-semibold shadow-[0_2px_0_#002d18] cursor-pointer"
                  >
                    Accept all cookies
                  </button>
                  <button
                    type="button"
                    onClick={() => setCookieChoice("rejected")}
                    className="px-3.5 py-2 bg-[#00703c] hover:bg-[#005a30] text-white text-sm font-semibold shadow-[0_2px_0_#002d18] cursor-pointer"
                  >
                    Reject additional cookies
                  </button>
                  <button
                    type="button"
                    onClick={() => setCookieChoice("preferences")}
                    className="px-2 py-2 text-sm text-[#1d70b8] underline hover:text-[#003078] cursor-pointer"
                  >
                    Set cookie preferences
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* GOV.UK Top Header Bar */}
          <div className="bg-[#0b0c0c] text-white px-4 sm:px-8 py-3 border-b-[6px] border-[#1d70b8]">
            <div className="max-w-3xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="font-bold tracking-wider text-base">
                  GOV.UK
                </span>
                <span className="text-sm text-[#d4d7d9] hidden sm:inline">
                  Book your driving test
                </span>
              </div>
              <span className="text-[11px] font-semibold px-2 py-0.5 bg-white/15 rounded text-white">
                DVSA Official
              </span>
            </div>
          </div>

          {/* GOV.UK Page Content */}
          <div className="max-w-3xl mx-auto px-4 sm:px-8 py-6 pb-20">
            {historyIndex === 0 || !selectedTestType ? (
              <div>
                <p className="text-sm text-[#505a5f] mb-1">
                  Step 1 of 9 – Choose type of test
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0b0c0c] mb-5">
                  Choose type of test
                </h3>

                <div className="divide-y divide-[#b1b4b6] border-y border-[#b1b4b6]">
                  {TEST_TYPES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedTestType(item);
                        navigateTo(
                          `https://driverpracticaltest.dvsa.gov.uk/application?test=${item.id}`
                        );
                      }}
                      className="w-full py-3.5 px-2 flex items-center justify-between gap-4 text-left hover:bg-[#f3f2f1] transition-colors cursor-pointer group"
                    >
                      <div>
                        <p className="text-base font-bold text-[#1d70b8] group-hover:underline">
                          {item.title}
                        </p>
                        <p className="text-sm text-[#505a5f] mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="text-[#1d70b8] font-bold text-lg shrink-0"
                      >
                        ›
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <button
                  type="button"
                  onClick={handleBack}
                  className="text-sm text-[#0b0c0c] underline mb-4 inline-flex items-center gap-1 cursor-pointer"
                >
                  ‹ Back
                </button>
                <p className="text-sm text-[#505a5f] mb-1">
                  Step 2 of 9 – Driving licence details
                </p>
                <h3 className="text-2xl font-bold text-[#0b0c0c] mb-3">
                  {selectedTestType.title}
                </h3>
                <p className="text-sm text-[#505a5f] mb-5">
                  You are inside your isolated UK cloud browser session.
                  Continue entering your DVSA details below when a slot alert
                  arrives.
                </p>
                <div className="p-4 bg-[#f3f2f1] border-l-4 border-[#1d70b8] text-sm text-[#0b0c0c]">
                  Session ready for{" "}
                  <strong>
                    {centres.length > 0
                      ? centres.map((c) => c.name).join(", ")
                      : "your selected centres"}
                  </strong>
                  . Keep this tab open to complete your booking immediately when
                  alerted.
                </div>
              </div>
            )}
          </div>

          {/* Persistent Floating Alert Status Chip */}
          <div className="sticky bottom-3 px-4 pb-3 flex justify-center sm:justify-end pointer-events-none">
            <div className="pointer-events-auto inline-flex items-center gap-2.5 pl-3 pr-2 py-2 rounded-full bg-[#14573F] text-white shadow-lg border border-white/15 text-xs">
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  alertsActive
                    ? "bg-emerald-400 animate-pulse"
                    : "bg-amber-300"
                }`}
              />
              <span className="font-medium truncate max-w-[200px] sm:max-w-xs">
                {alertsActive
                  ? `Watching ${centreSummary} · ${dateSummary}`
                  : "Alerts paused"}
              </span>
              {alertsActive && (
                <button
                  type="button"
                  onClick={handleStopAlertsClick}
                  disabled={stoppingAlerts}
                  className="px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white font-semibold transition-colors cursor-pointer shrink-0"
                >
                  {stoppingAlerts ? "Stopping..." : "Stop alerts"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
