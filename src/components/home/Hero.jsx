"use client";

import { useState, useEffect } from "react";

const VIDEO_CAPTIONS = [
  "Booking Preferences",
  "Who should we alert?",
  "Your mobile receives…",
];

export default function Hero({ onStart }) {
  const [captionIndex, setCaptionIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCaptionIndex((prev) => (prev + 1) % VIDEO_CAPTIONS.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20">
      {/* Subtle pale-green gradient blob behind */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,87,63,0.12)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative max-w-[1270px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-6 space-y-6 animate-enter">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--accent-tint)] border border-[var(--accent)]/15 text-[var(--accent-tint-text)] text-xs font-semibold">
            <svg
              className="w-3.5 h-3.5 shrink-0"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z" />
            </svg>
            <span>AI-powered cloud browser</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.06] text-[var(--text-main)]">
            Built for{" "}
            <em className="italic text-[var(--accent)]">
              booking
              <br />
              your driving test.
            </em>
          </h1>

          {/* Pricing Card */}
          <div className="max-w-[460px] space-y-4">
            <div className="rounded-[20px] bg-[var(--bg-card)] border border-[var(--border-soft)] p-6 shadow-[0_8px_28px_-10px_rgba(20,32,26,0.08)]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.09em] text-[var(--text-muted)]">
                  YOUR TEST FIRST. PAYMENT AFTER.
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-tint)] text-[var(--accent-tint-text)] text-[11px] font-semibold shrink-0">
                  No prepay
                </span>
              </div>

              <div className="flex items-baseline gap-2 mb-2">
                <span className="font-display text-5xl font-semibold text-[var(--accent)]">
                  £0
                </span>
                <span className="text-sm font-medium text-[var(--text-muted)]">
                  to start
                </span>
              </div>

              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Launch free. Pay for your cloud browser only after a confirmed
                booking.
              </p>

              <div className="my-4 border-t border-[var(--border-soft)]" />

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[var(--text-main)]">
                <span className="inline-flex items-center gap-1.5">
                  <svg
                    className="w-4 h-4 text-[var(--accent)]"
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
                  No subscription
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <svg
                    className="w-4 h-4 text-[var(--accent)]"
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
                  No booking, no charge
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onStart}
              className="w-full h-[52px] px-6 rounded-[12px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[15px] font-semibold shadow-sm transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
            >
              <span>Start for free →</span>
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Phone-style video frame */}
        <div className="lg:col-span-6 flex flex-col items-center animate-enter-1">
          <div className="relative w-[270px] sm:w-[300px]">
            {/* Tilted rounded pale-green shape behind */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -rotate-6 scale-[1.03] rounded-[32px] bg-[var(--accent-tint)] border border-[var(--accent)]/15"
            />

            {/* Phone Video Frame */}
            <div className="relative rounded-[28px] border-[8px] border-white dark:border-[#1B2E26] bg-[#14573F] shadow-2xl overflow-hidden aspect-[9/16]">
              <video
                className="w-full h-full object-cover"
                src="/videos/demo-placeholder.mp4"
                poster="/images/demo-poster.svg"
                width={300}
                height={533}
                autoPlay
                loop
                muted
                playsInline
                preload="none"
                aria-label="Study Portal mobile app flow preview"
              />

              {/* Dark scrim + animated white captions */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex flex-col justify-end p-5 pointer-events-none">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-emerald-200 mb-1">
                  Live flow preview
                </span>
                <p
                  key={captionIndex}
                  className="font-display text-2xl font-semibold text-white leading-snug animate-enter"
                >
                  {VIDEO_CAPTIONS[captionIndex]}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-4 text-xs font-medium text-[var(--text-muted)] text-center">
            See your cloud browser in action
          </p>
        </div>
      </div>
    </section>
  );
}
