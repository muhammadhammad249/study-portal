"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import DemoApplicationForm from "@/components/student/DemoApplicationForm";
import PaymentSubmissionForm from "@/components/student/PaymentSubmissionForm";

export default function BrowserGatewayClient({
  user,
  application,
  payment,
  session,
}) {
  // null = closed | 'booking' = Step 01 Modal | 'payment' = Step 02 Modal
  const [activeModal, setActiveModal] = useState(null);

  const isPaymentApproved = payment?.status === "APPROVED";
  const isPaymentPending = payment?.status === "PENDING";
  const isPaymentRejected = payment?.status === "REJECTED";

  // Close modal on Escape key & lock background scroll
  useEffect(() => {
    if (!activeModal) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveModal(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeModal]);

  const formatShortDate = (dateStr) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Determine current unlock status & primary action
  let statusBadge = "Action Required";
  let statusColor = "bg-violet-500/15 text-violet-300 border-violet-500/30";
  let headline = "Unlock your isolated UK Cloud Browser.";
  let subtext =
    "This dedicated cloud browser gives you a clean UK IP and persistent tabs so you can book your UK driving test from any device. Complete the steps below to unlock access.";

  if (!application) {
    statusBadge = "Step 1 of 2 Pending";
    headline = "First, set your UK test centre & dates.";
    subtext =
      "Tell us your driving licence number, preferred UK test centre, and target date range so we can configure your cloud session.";
  } else if (!payment || isPaymentRejected) {
    statusBadge = isPaymentRejected
      ? "Payment Rejected"
      : "Step 2 of 2 Pending";
    statusColor = isPaymentRejected
      ? "bg-rose-500/15 text-rose-300 border-rose-500/30"
      : "bg-amber-500/15 text-amber-300 border-amber-500/30";
    headline = isPaymentRejected
      ? "Please resubmit your payment proof."
      : "Complete payment verification to unlock.";
    subtext =
      payment?.rejectionReason ||
      "Your test centre preferences are saved. Submit your PKR 5,000 payment receipt and Transaction ID (TID) to activate your UK browser node.";
  } else if (isPaymentPending) {
    statusBadge = "Under Admin Review";
    statusColor = "bg-amber-500/15 text-amber-300 border-amber-500/30";
    headline = "Your payment proof is being verified.";
    subtext =
      "We have received your payment receipt. Once an administrator approves it, your dedicated UK Cloud Browser will automatically unlock on this page.";
  } else if (isPaymentApproved) {
    statusBadge = "Provisioning Node";
    statusColor = "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
    headline = "Payment approved — assigning your UK container.";
    subtext =
      "Your verification is complete. Our admin team is attaching your active UK browser session URL. Refresh shortly to launch.";
  }

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Top Context Banner */}
        <div className="rounded-3xl bg-[#111116] border border-white/10 p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] relative overflow-hidden animate-enter">
          <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 bg-violet-600/15 rounded-full blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-24 right-10 w-72 h-72 bg-rose-500/10 rounded-full blur-[110px]" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-violet-400">
                  UK Cloud Browser Portal
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${statusColor}`}
                >
                  {statusBadge}
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                {headline}
              </h1>

              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {subtext}
              </p>
            </div>

            {/* Direct Primary CTA */}
            <div className="shrink-0 flex flex-wrap items-center gap-3">
              {!application ? (
                <button
                  type="button"
                  onClick={() => setActiveModal("booking")}
                  className="px-6 py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-violet-600/25 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  Step 01: Set Test Centre &amp; Dates →
                </button>
              ) : !payment || isPaymentRejected ? (
                <button
                  type="button"
                  onClick={() => setActiveModal("payment")}
                  className="px-6 py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-violet-600/25 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  Step 02: Verify Payment (PKR 5,000) →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveModal("payment")}
                  className="px-5 py-3 rounded-2xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-xs font-semibold text-zinc-200 transition cursor-pointer"
                >
                  View Submitted Receipt →
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Main 2-Column Interactive Preview + Unlock Checklist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch animate-enter-1">
          {/* Left 7 Columns: Realistic Visual Preview of What the Cloud Browser Looks Like */}
          <div className="lg:col-span-7 rounded-3xl bg-[#111116] border border-white/10 overflow-hidden flex flex-col shadow-xl">
            {/* Mock Browser Top Chrome */}
            <div className="px-4 py-3 bg-[#09090B] border-b border-white/[0.08] flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>

              <div className="flex-1 mx-2 px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.07] text-[11px] font-mono text-zinc-400 truncate text-center">
                🔒 uk-london-node.studentcloud.io
              </div>

              <span className="px-2 py-0.5 rounded-md bg-violet-500/15 text-violet-300 border border-violet-500/25 text-[10px] font-semibold shrink-0">
                Preview
              </span>
            </div>

            {/* Simulated Browser Viewport with Locked Overlay */}
            <div className="relative flex-1 min-h-[320px] p-6 bg-[#09090B]/90 flex flex-col items-center justify-center text-center overflow-hidden">
              {/* Subtle Background Grid */}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px]" />
              <div className="pointer-events-none absolute w-64 h-64 bg-violet-600/15 rounded-full blur-[90px]" />

              <div className="relative z-10 max-w-md space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-violet-500/15 border border-violet-500/30 text-violet-300 mx-auto flex items-center justify-center">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>

                <div className="space-y-1.5">
                  <h2 className="font-display text-xl font-bold text-white">
                    {session?.sessionLabel || "UK Cloud Browser Workspace"}
                  </h2>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Once unlocked, a full interactive UK browser opens right
                    inside this window for{" "}
                    <span className="text-zinc-200 font-medium">
                      {user.fullName}
                    </span>
                    —complete with 1-click Licence copy, UK IP, and saved tabs.
                  </p>
                </div>

                {/* Feature Pills */}
                <div className="grid grid-cols-3 gap-2.5 pt-2 text-left">
                  <div className="p-3 rounded-2xl bg-[#111116] border border-white/[0.08]">
                    <span className="text-[10px] text-zinc-500 block">
                      Location
                    </span>
                    <span className="text-xs font-semibold text-white mt-0.5 block">
                      London, UK
                    </span>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#111116] border border-white/[0.08]">
                    <span className="text-[10px] text-zinc-500 block">
                      Tabs &amp; State
                    </span>
                    <span className="text-xs font-semibold text-emerald-400 mt-0.5 block">
                      24/7 Saved
                    </span>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#111116] border border-white/[0.08]">
                    <span className="text-[10px] text-zinc-500 block">
                      Devices
                    </span>
                    <span className="text-xs font-semibold text-violet-300 mt-0.5 block">
                      Mobile &amp; PC
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Clear Step-by-Step Unlock Checklist */}
          <div className="lg:col-span-5 rounded-3xl bg-[#111116] border border-white/10 p-6 flex flex-col justify-between space-y-5 shadow-xl">
            <div className="space-y-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-400">
                  Unlock Roadmap
                </span>
                <h2 className="font-display text-xl font-bold text-white mt-0.5">
                  How to activate access
                </h2>
              </div>

              {/* Step 01 Item */}
              <div
                className={`p-4 rounded-2xl border transition ${
                  application
                    ? "bg-violet-500/[0.07] border-violet-500/30"
                    : "bg-[#09090B] border-white/10"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">
                    01. Test Centre &amp; Dates
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      application
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-violet-500/15 text-violet-300"
                    }`}
                  >
                    {application ? "✓ Completed" : "Pending"}
                  </span>
                </div>

                <p className="text-[11px] text-zinc-400 mt-1">
                  {application
                    ? `${application.preferredLocation} (${formatShortDate(application.startDate)} – ${formatShortDate(application.endDate)})`
                    : "Enter your driving licence number and preferred UK centre."}
                </p>

                {!isPaymentApproved && (
                  <button
                    type="button"
                    onClick={() => setActiveModal("booking")}
                    className="mt-2.5 text-xs font-semibold text-violet-400 hover:text-violet-300 transition cursor-pointer"
                  >
                    {application ? "Edit Preferences →" : "Configure Now →"}
                  </button>
                )}
              </div>

              {/* Step 02 Item */}
              <div
                className={`p-4 rounded-2xl border transition ${
                  isPaymentApproved
                    ? "bg-violet-500/[0.07] border-violet-500/30"
                    : "bg-[#09090B] border-white/10"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">
                    02. Payment Verification (PKR 5,000)
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      isPaymentApproved
                        ? "bg-emerald-500/15 text-emerald-300"
                        : isPaymentPending
                          ? "bg-amber-500/15 text-amber-300"
                          : "bg-white/[0.06] text-zinc-400"
                    }`}
                  >
                    {payment ? payment.status : "Awaiting"}
                  </span>
                </div>

                <p className="text-[11px] text-zinc-400 mt-1">
                  {payment
                    ? `TID: ${payment.transactionId} (${payment.paymentMethod.replace("_", " ")})`
                    : "Upload JazzCash, EasyPaisa, or Bank Transfer receipt screenshot."}
                </p>

                {application && (
                  <button
                    type="button"
                    onClick={() => setActiveModal("payment")}
                    className="mt-2.5 text-xs font-semibold text-rose-400 hover:text-rose-300 transition cursor-pointer"
                  >
                    {payment && !isPaymentRejected
                      ? "View Receipt Status →"
                      : "Submit Payment Proof →"}
                  </button>
                )}
              </div>

              {/* Step 03 Item */}
              <div className="p-4 rounded-2xl bg-[#09090B] border border-white/[0.08]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-zinc-200">
                    03. Launch UK Cloud Browser
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/[0.05] text-zinc-400">
                    Auto-Unlocks
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-1">
                  Once payment is approved, clicking &ldquo;Browser&rdquo; in
                  the top menu opens your private UK browser directly.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs">
              <Link
                href="/dashboard"
                className="text-zinc-400 hover:text-white transition"
              >
                ← Back to Dashboard
              </Link>
              <Link
                href="/contact"
                className="font-semibold text-violet-400 hover:text-violet-300 transition"
              >
                Need Help?
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Direct Modal Overlay so user doesn't have to leave /browser */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto no-scrollbar"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl my-auto rounded-3xl shadow-[0_32px_80px_-20px_rgba(0,0,0,0.95)] animate-modal-pop"
          >
            {activeModal === "booking" && (
              <DemoApplicationForm
                initialApplication={application}
                isLocked={isPaymentApproved}
                onCancel={() => setActiveModal(null)}
                onSuccess={() => {
                  if (!payment || isPaymentRejected) {
                    setActiveModal("payment");
                  } else {
                    setActiveModal(null);
                  }
                }}
              />
            )}

            {activeModal === "payment" && (
              <PaymentSubmissionForm
                hasApplication={Boolean(application)}
                existingPayment={payment}
                onCancel={() => setActiveModal(null)}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}
