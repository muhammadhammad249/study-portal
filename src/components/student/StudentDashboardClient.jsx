"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import BookingFlowModal from "@/components/student/BookingFlowModal";
import CloudBrowserView from "@/components/browser/CloudBrowserView";
import { CloudSparkleLogo } from "@/components/student/Navbar";

const FEATURES = [
  {
    title: "Your own cloud browser",
    description:
      "Access your booking session from your phone, tablet or computer.",
    icon: (
      <svg
        className="w-5 h-5 text-[#14573F]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
        />
      </svg>
    ),
  },
  {
    title: "AI prediction signals",
    description:
      "Get signals for when slots are likely to open at your chosen centres.",
    icon: (
      <svg
        className="w-5 h-5 text-[#14573F]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
        />
      </svg>
    ),
  },
  {
    title: "You stay in control",
    description:
      "Open your browser when alerted and complete the booking yourself.",
    icon: (
      <svg
        className="w-5 h-5 text-[#14573F]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
];

export default function StudentDashboardClient({
  user,
  application,
  session,
}) {
  const router = useRouter();
  const [showSplash, setShowSplash] = useState(false);
  const [splashFading, setSplashFading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showBrowserView, setShowBrowserView] = useState(false);
  const [browserState, setBrowserState] = useState(() => ({
    centres: application?.centres || [],
    startDate: application?.startDate || "",
    endDate: application?.endDate || "",
    foundSlot: session?.foundSlot || null,
    alertsActive: session?.status === "ACTIVE",
  }));

  // Optional first-load splash (~1.5s, fades out)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadySeen = sessionStorage.getItem("sb_splash_seen");
    if (reducedMotion || alreadySeen) return;

    sessionStorage.setItem("sb_splash_seen", "1");
    const showTimer = setTimeout(() => setShowSplash(true), 0);
    const fadeTimer = setTimeout(() => setSplashFading(true), 1200);
    const hideTimer = setTimeout(() => setShowSplash(false), 1600);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  const handleLaunched = (launchedData) => {
    setIsModalOpen(false);
    setBrowserState({
      centres: launchedData.centres || [],
      startDate: launchedData.startDate || "",
      endDate: launchedData.endDate || "",
      foundSlot: launchedData.foundSlot || null,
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
      {/* Optional First-Load Splash */}
      {showSplash && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-50 bg-[#0E3F2E] text-white flex flex-col items-center justify-center px-6 text-center transition-opacity duration-300 ${
            splashFading ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center mb-5">
            <CloudSparkleLogo className="w-9 h-9" />
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-200/80 mb-2">
            MEET STUDENT BROWSER
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
            Your next test <em className="italic text-emerald-200">starts here.</em>
          </h2>
          <p className="mt-2.5 text-sm text-emerald-100/80">
            Choose your centres. Get alerted. Book.
          </p>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 pb-16 space-y-12 sm:space-y-16">
        {/* HERO SECTION (Mobile-first 390px -> Desktop) */}
        <section className="max-w-2xl mx-auto text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6EFE9] border border-[#C6DDD0] text-[#14573F] text-xs font-semibold mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#14573F]" />
            <span>AI-powered cloud browser</span>
          </div>

          <h1 className="font-display text-[36px] leading-[1.1] sm:text-5xl sm:leading-[1.08] font-semibold tracking-tight text-[#181A18] mb-6">
            Built for{" "}
            <em className="italic text-[#14573F]">
              booking your driving test.
            </em>
          </h1>

          {/* Pricing Card */}
          <div className="rounded-[20px] bg-[#FCFBF8] border border-[#E5E1D8] p-5 sm:p-6 text-left shadow-[0_6px_24px_-8px_rgba(20,87,63,0.08)] mb-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5C615C]">
                YOUR TEST FIRST. PAYMENT AFTER.
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E6EFE9] text-[#14573F] text-[11px] font-semibold shrink-0">
                No prepay
              </span>
            </div>

            <div className="flex items-baseline gap-2 mb-2">
              <span className="font-display text-5xl font-semibold text-[#181A18]">
                £0
              </span>
              <span className="text-sm font-medium text-[#5C615C]">
                to start
              </span>
            </div>

            <p className="text-sm text-[#3A3E3A] leading-relaxed">
              Launch free. Pay for your cloud browser only after a confirmed
              booking.
            </p>

            <div className="my-4 border-t border-[#ECE8DF]" />

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#181A18]">
                <svg
                  className="w-4 h-4 text-[#14573F] shrink-0"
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
                <span>No subscription</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#181A18]">
                <svg
                  className="w-4 h-4 text-[#14573F] shrink-0"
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
                <span>No booking, no charge</span>
              </div>
            </div>
          </div>

          <Button onClick={() => setIsModalOpen(true)}>
            Start for free →
          </Button>
        </section>

        {/* FEATURE SECTION */}
        <section className="space-y-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#181A18] mb-2">
              Fast, stable cloud browser
            </h2>
            <p className="text-sm sm:text-base text-[#5C615C] leading-relaxed">
              Your own browser runs in the cloud, ready the moment a slot
              appears.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="rounded-[18px] bg-[#FCFBF8] border border-[#E5E1D8] p-5 transition-colors duration-200 hover:border-[#C6DDD0]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E6EFE9] flex items-center justify-center mb-4">
                  {feat.icon}
                </div>
                <h3 className="font-display text-lg font-semibold text-[#181A18] mb-1.5">
                  {feat.title}
                </h3>
                <p className="text-sm text-[#5C615C] leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* DARK GREEN FINAL CTA SECTION */}
        <section className="rounded-[20px] bg-[#14573F] text-white p-6 sm:p-10 shadow-lg">
          <div className="max-w-2xl space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold leading-snug">
              A browser built for one thing:{" "}
              <em className="italic text-emerald-200">
                booking your driving test.
              </em>
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
              Set your preferred UK test centres, add up to two extra numbers
              for alerts, and launch your cloud browser with £0 upfront.
            </p>
            <div className="pt-1 sm:max-w-xs">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="w-full h-[52px] px-5 rounded-[12px] bg-white hover:bg-[#F7F5F0] text-[#14573F] text-[15px] font-semibold shadow-sm transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#14573F]"
              >
                Launch browser &amp; get AI alerts
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* 4-Step Booking Flow Modal */}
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
