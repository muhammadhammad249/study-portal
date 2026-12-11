"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CloudSparkleLogo } from "@/components/student/Navbar";
import BookingFlowModal from "@/components/student/BookingFlowModal";
import CloudBrowserView from "@/components/browser/CloudBrowserView";

const BROWSER_CARDS = [
  {
    title: "Your own cloud browser",
    description:
      "Access your booking session from your phone, tablet or computer.",
    delayClass: "animate-enter",
    icon: (
      <svg
        className="w-5 h-5 text-[var(--accent)] shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-label="Cloud browser icon"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
        />
      </svg>
    ),
  },
  {
    title: "AI prediction signals",
    description:
      "Get signals for when slots are likely to open at your chosen centres.",
    delayClass: "animate-enter-1",
    icon: (
      <svg
        className="w-5 h-5 text-[var(--accent)] shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-label="AI prediction sparkle icon"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
        />
      </svg>
    ),
  },
  {
    title: "You stay in control",
    description:
      "Open your browser when alerted and complete the booking yourself.",
    delayClass: "animate-enter-2",
    icon: (
      <svg
        className="w-5 h-5 text-[var(--accent)] shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-label="Control check icon"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
];

export default function BrowserGatewayClient({ user, application, session }) {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showBrowserView, setShowBrowserView] = useState(false);
  const [browserState, setBrowserState] = useState(() => ({
    centres: application?.centres || [],
    startDate: application?.startDate || "",
    endDate: application?.endDate || "",
    foundSlot: session?.foundSlot || null,
    uniqueToken: session?.uniqueToken || "",
    sharePath: "",
    alertsActive: session?.status === "ACTIVE",
  }));

  const handleLaunchClick = () => {
    if (!user) {
      router.push("/signin");
      return;
    }
    setIsModalOpen(true);
  };

  const handleLaunched = (launchedData) => {
    setIsModalOpen(false);
    setBrowserState({
      centres: launchedData.centres || [],
      startDate: launchedData.startDate || "",
      endDate: launchedData.endDate || "",
      foundSlot: launchedData.foundSlot || null,
      uniqueToken: launchedData.session?.uniqueToken || "",
      sharePath: launchedData.sharePath || "",
      alertsActive: true,
    });
    setShowBrowserView(true);
    router.refresh();
  };

  if (showBrowserView) {
    return (
      <CloudBrowserView
        centres={browserState.centres}
        startDate={browserState.startDate}
        endDate={browserState.endDate}
        foundSlot={browserState.foundSlot}
        uniqueToken={browserState.uniqueToken}
        sharePath={browserState.sharePath}
        alertsActive={browserState.alertsActive}
        onStopAlerts={() => {
          setBrowserState((prev) => ({ ...prev, alertsActive: false }));
          router.refresh();
        }}
        onClose={() => setShowBrowserView(false)}
      />
    );
  }

  return (
    <>
      <section className="bg-[var(--bg-page)] min-h-[calc(100vh-5rem)] flex items-center py-12 sm:py-16">
        <div className="w-full max-w-[1100px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 lg:gap-14">
            {/* LEFT COLUMN */}
            <div className="space-y-4 animate-enter">
              <CloudSparkleLogo className="w-16 h-16 sm:w-[72px] sm:h-[72px]" />
              <h1 className="font-display font-semibold text-[38px] sm:text-[44px] leading-[1.1] tracking-tight text-[var(--text-main)]">
                Study Portal
              </h1>
              <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[var(--text-muted)] max-w-[360px]">
                Choose your test centres and dates, receive AI prediction
                signals, and complete the booking yourself in your cloud
                browser.
              </p>
            </div>

            {/* RIGHT COLUMN */}
            <div className="w-full lg:w-[420px] shrink-0 space-y-6">
              <ul className="space-y-3" aria-label="Cloud browser features">
                {BROWSER_CARDS.map((card) => (
                  <li
                    key={card.title}
                    className={`rounded-[12px] bg-[#ECEEE7] dark:bg-[var(--bg-card)] border border-[var(--border-soft)] p-4 flex items-start gap-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/40 ${card.delayClass}`}
                  >
                    <div className="mt-0.5">{card.icon}</div>
                    <div className="space-y-0.5">
                      <h2 className="text-[15px] font-bold text-[var(--text-main)] leading-snug">
                        {card.title}
                      </h2>
                      <p className="text-[13px] text-[var(--text-muted)] leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={handleLaunchClick}
                className="w-full h-[48px] px-5 rounded-[10px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-label="Globe icon"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                  />
                </svg>
                <span>Launch browser &amp; get AI alerts</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <BookingFlowModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        user={user}
        initialApplication={application}
        onLaunched={handleLaunched}
      />
    </>
  );
}
