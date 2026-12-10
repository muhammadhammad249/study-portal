"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import DemoApplicationForm from "@/components/student/DemoApplicationForm";
import PaymentSubmissionForm from "@/components/student/PaymentSubmissionForm";

const PAYMENT_DIRECTORY = [
  {
    method: "JazzCash Mobile Account",
    title: "Student Cloud Services",
    number: "0300-1234567",
    badge: "Instant",
  },
  {
    method: "EasyPaisa Mobile Account",
    title: "Student Cloud Services",
    number: "0345-7654321",
    badge: "Instant",
  },
  {
    method: "Meezan Bank / Raast IBAN",
    title: "Student Cloud Services Pvt Ltd",
    number: "PK36MEZN0001230104567890",
    badge: "Bank",
  },
];

const FAQS = [
  {
    q: "How quickly is my payment verified?",
    a: "Once you upload your receipt screenshot along with a valid Transaction ID (TID), our team verifies it and activates your UK cloud browser session shortly.",
  },
  {
    q: "Are my open browser tabs and logins saved?",
    a: "Yes. Your cloud container runs with persistent storage. Re-opening your unique session link restores your exact tabs, cookies, and session state.",
  },
  {
    q: "Can I switch between mobile and laptop?",
    a: "Yes, your isolated UK browser streams directly inside any mobile or desktop browser without requiring VPNs or extra software.",
  },
  {
    q: "Can I modify my test centre or dates later?",
    a: "You can update your driving licence number, preferred UK centre, and target date range anytime before your payment is approved.",
  },
];

export default function StudentDashboardClient({
  user,
  application,
  payment,
  session,
}) {
  // null = closed | 'booking' = Step 01 Modal | 'payment' = Step 02 Modal
  const [activeModal, setActiveModal] = useState(null);
  const [activeTab, setActiveTab] = useState("specs");
  const [copiedText, setCopiedText] = useState("");
  const [checklist, setChecklist] = useState({
    licence: Boolean(application),
    centre: Boolean(application?.preferredLocation),
    receipt: Boolean(payment),
    browser: true,
  });

  const isPaymentApproved = payment?.status === "APPROVED";
  const isPaymentPending = payment?.status === "PENDING";
  const isSessionActive = session?.status === "ACTIVE";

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

  const getWindowDays = () => {
    if (!application?.startDate || !application?.endDate) return null;
    const start = new Date(application.startDate);
    const end = new Date(application.endDate);
    const days = Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;
    return days > 0 ? days : null;
  };

  const windowDays = getWindowDays();
  const completedChecklistCount =
    Object.values(checklist).filter(Boolean).length;

  const handleCopy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedText(value);
      setTimeout(() => setCopiedText(""), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const toggleChecklistItem = (key) => {
    setChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const roadmapSteps = [
    {
      num: "01",
      title: "Account Active",
      desc: "Portal profile & credentials verified",
      status: "Verified",
      done: true,
      onClick: null,
    },
    {
      num: "02",
      title: "Booking Preferences",
      desc: application
        ? application.preferredLocation
        : "Select UK test centre & date range",
      status: application ? "Saved" : "Action Needed",
      done: Boolean(application),
      onClick: !isPaymentApproved ? () => setActiveModal("booking") : null,
    },
    {
      num: "03",
      title: "Payment Verification",
      desc: isPaymentApproved
        ? "PKR 5,000 verified & approved"
        : isPaymentPending
          ? "Receipt under admin review"
          : "Submit JazzCash / Bank proof",
      status: isPaymentApproved
        ? "Approved"
        : isPaymentPending
          ? "Pending"
          : "Awaiting",
      done: isPaymentApproved,
      onClick: application ? () => setActiveModal("payment") : null,
    },
    {
      num: "04",
      title: "UK Cloud Browser",
      desc: isSessionActive
        ? `${session.sessionLabel} online`
        : "Dedicated node unlocks after approval",
      status: isSessionActive ? "Online" : "Standby",
      done: isSessionActive,
      onClick: null,
    },
  ];

  return (
    <>
      <div className="max-w-6xl mx-auto space-y-8 pb-10">
        {/* 1. Split Command Center Hero + Floating Live Cloud Telemetry Window */}
        <section className="rounded-3xl bg-[#111116] border border-white/10 p-6 sm:p-8 lg:p-9 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] relative overflow-hidden animate-enter">
          {/* Subtle Ambient Glows */}
          <div className="pointer-events-none absolute -top-28 -left-24 w-80 h-80 bg-violet-600/15 rounded-full blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-28 right-8 w-80 h-80 bg-rose-500/10 rounded-full blur-[110px]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Editorial Content */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-300 text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                  <span>Welcome back, {user.fullName}</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-medium text-zinc-400">
                  UK Static IP · 99.9% Uptime
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.15]">
                Your dedicated{" "}
                <span className="italic text-violet-400">cloud booking</span>{" "}
                command centre.
              </h1>

              <p className="text-sm text-zinc-400 max-w-xl leading-relaxed">
                Configure your target UK driving test centre, verify your
                one-time session fee, and launch an isolated UK cloud browser
                directly from any phone or laptop.
              </p>

              {/* Highlight Chips */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-zinc-300">
                <span className="flex items-center gap-1.5">
                  <span className="text-violet-400 font-bold">✓</span> UK
                  Residential Endpoint
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-violet-400 font-bold">✓</span> 24/7
                  Persistent Tabs
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-rose-400 font-bold">✓</span> Zero VPN
                  Needed
                </span>
              </div>

              {/* Primary CTA & Quick Secondary Button */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                {isSessionActive ? (
                  <Link
                    href={`/session/${session.uniqueToken}`}
                    className="btn-shimmer inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold shadow-lg shadow-violet-600/30 hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
                    <span>Launch Cloud Browser →</span>
                  </Link>
                ) : !application ? (
                  <button
                    type="button"
                    onClick={() => setActiveModal("booking")}
                    className="btn-shimmer inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold shadow-lg shadow-violet-600/30 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
                  >
                    <span>Start for free →</span>
                  </button>
                ) : !payment || payment.status === "REJECTED" ? (
                  <button
                    type="button"
                    onClick={() => setActiveModal("payment")}
                    className="btn-shimmer inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold shadow-lg shadow-violet-600/30 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
                  >
                    <span>Complete Payment Verification →</span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#09090B] border border-white/10 text-xs font-medium text-zinc-200">
                    <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
                    <span>
                      {isPaymentPending
                        ? "Payment proof submitted — under admin review"
                        : "Payment verified — assigning your cloud node"}
                    </span>
                  </div>
                )}

                {application && !isPaymentApproved && (
                  <button
                    type="button"
                    onClick={() => setActiveModal("booking")}
                    className="px-4 py-3.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-semibold text-zinc-300 hover:text-white transition cursor-pointer"
                  >
                    Edit Preferences
                  </button>
                )}
              </div>
            </div>

            {/* Right Floating Live UK Browser Telemetry Window */}
            <div className="lg:col-span-5 animate-float">
              <div className="rounded-2xl bg-[#09090B] border border-white/15 shadow-2xl overflow-hidden">
                {/* Mock Browser Chrome Header */}
                <div className="px-4 py-2.5 bg-white/[0.03] border-b border-white/[0.08] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <div className="flex-1 mx-2 px-3 py-1 rounded-md bg-black/60 border border-white/[0.06] text-[10px] font-mono text-zinc-400 truncate text-center">
                    🔒 uk-lon-04.studentcloud.io
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400">
                    16ms
                  </span>
                </div>

                {/* Live Telemetry Body */}
                <div className="p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                        Target Booking Centre
                      </p>
                      <p className="text-sm font-bold text-white mt-0.5 truncate">
                        {application?.preferredLocation ||
                          "Awaiting Centre Setup"}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border shrink-0 ${
                        isSessionActive
                          ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                          : "bg-violet-500/15 text-violet-300 border-violet-500/30"
                      }`}
                    >
                      {isSessionActive ? "● Node Live" : "● Standby"}
                    </span>
                  </div>

                  {/* 3 Mini Metric Boxes */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <span className="text-[10px] text-zinc-500 block">
                        Session Fee
                      </span>
                      <span className="text-xs font-bold text-white mt-0.5 block">
                        PKR 5,000
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <span className="text-[10px] text-zinc-500 block">
                        Date Span
                      </span>
                      <span className="text-xs font-bold text-violet-300 mt-0.5 block">
                        {windowDays ? `${windowDays} Days` : "Not Set"}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <span className="text-[10px] text-zinc-500 block">
                        Node Spec
                      </span>
                      <span className="text-xs font-bold text-rose-300 mt-0.5 block">
                        UK · 4GB
                      </span>
                    </div>
                  </div>

                  {/* Key-Value Status Rows */}
                  <div className="space-y-2 pt-2.5 border-t border-white/[0.07] text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Driving Licence</span>
                      <span className="font-mono font-semibold text-zinc-200">
                        {application?.licenceNumber || "—"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Payment Status</span>
                      <span
                        className={`font-semibold ${
                          isPaymentApproved
                            ? "text-emerald-400"
                            : isPaymentPending
                              ? "text-rose-400"
                              : "text-zinc-400"
                        }`}
                      >
                        {payment ? payment.status : "Not Submitted"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Assigned Container</span>
                      <span className="font-mono text-zinc-200">
                        {session?.sessionLabel || "Unassigned"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Interactive 01 - 04 Architectural Roadmap */}
          <div className="relative z-10 mt-8 pt-7 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {roadmapSteps.map((step) => (
              <div
                key={step.num}
                onClick={step.onClick || undefined}
                className={`group rounded-2xl p-4 border transition-all duration-300 hover:-translate-y-1 ${
                  step.onClick ? "cursor-pointer" : ""
                } ${
                  step.done
                    ? "bg-gradient-to-b from-violet-500/[0.12] to-[#09090B]/80 border-violet-500/35"
                    : "bg-[#09090B]/70 border-white/[0.08] hover:border-white/20"
                }`}
              >
                <div
                  className={`h-0.5 w-full rounded-full mb-3.5 transition-colors ${
                    step.done
                      ? "bg-violet-500"
                      : "bg-white/10 group-hover:bg-white/25"
                  }`}
                />

                <div className="flex items-center justify-between">
                  <span
                    className={`font-display text-2xl font-bold ${
                      step.done ? "text-violet-400" : "text-zinc-600"
                    }`}
                  >
                    {step.num}
                  </span>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                      step.done
                        ? "bg-violet-500/15 text-violet-300 border border-violet-500/25"
                        : "bg-white/[0.05] text-zinc-400"
                    }`}
                  >
                    {step.status}
                  </span>
                </div>

                <h3 className="text-sm font-semibold text-white mt-2.5">
                  {step.title}
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5 truncate">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Three Detailed Bento Overview Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-enter-1">
          {/* Card 1: Booking Preferences */}
          <div className="rounded-3xl bg-[#111116] border border-white/[0.09] p-6 flex flex-col justify-between hover:border-violet-500/35 hover:-translate-y-1 transition-all duration-300 shadow-lg">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-violet-400">
                  01 · Booking Setup
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                    application
                      ? "bg-violet-500/15 text-violet-300 border border-violet-500/25"
                      : "bg-white/[0.05] text-zinc-400"
                  }`}
                >
                  {application ? "Saved" : "Not Set"}
                </span>
              </div>

              <h2 className="font-display text-xl font-bold text-white mt-3.5">
                {application
                  ? application.preferredLocation
                  : "Test Centre & Dates"}
              </h2>

              <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                {application
                  ? "Your target DVSA centre and preferred date window are saved for session provisioning."
                  : "Select your driving licence details, preferred UK centre, and target date range."}
              </p>

              <div className="mt-4 p-3.5 rounded-2xl bg-[#09090B] border border-white/[0.07] space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Licence No.</span>
                  <span className="font-mono font-semibold text-zinc-200">
                    {application?.licenceNumber || "Not entered"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Target Window</span>
                  <span className="text-zinc-200 font-medium">
                    {application
                      ? `${formatShortDate(application.startDate)} – ${formatShortDate(application.endDate)}`
                      : "Not selected"}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.07]">
              {isPaymentApproved ? (
                <span className="text-xs text-zinc-500">
                  🔒 Locked after payment approval
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveModal("booking")}
                  className="w-full py-2.5 px-4 rounded-xl bg-violet-500/10 hover:bg-violet-600 text-violet-300 hover:text-white border border-violet-500/25 text-xs font-semibold transition-all duration-200 cursor-pointer"
                >
                  {application ? "Edit Preferences →" : "Configure Now →"}
                </button>
              )}
            </div>
          </div>

          {/* Card 2: Payment & Verification */}
          <div className="rounded-3xl bg-[#111116] border border-white/[0.09] p-6 flex flex-col justify-between hover:border-rose-500/35 hover:-translate-y-1 transition-all duration-300 shadow-lg">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-400">
                  02 · Verification
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                    isPaymentApproved
                      ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/25"
                      : isPaymentPending
                        ? "bg-rose-500/15 text-rose-300 border border-rose-500/25"
                        : "bg-white/[0.05] text-zinc-400"
                  }`}
                >
                  {payment ? payment.status : "Awaiting"}
                </span>
              </div>

              <div className="mt-3.5 flex items-baseline gap-2">
                <h2 className="font-display text-2xl font-bold text-white">
                  PKR 5,000
                </h2>
                <span className="text-xs text-zinc-400">/ one-time</span>
              </div>

              <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                Covers dedicated UK browser node allocation, persistent storage,
                and multi-device access.
              </p>

              <div className="mt-4 p-3.5 rounded-2xl bg-[#09090B] border border-white/[0.07] space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Method</span>
                  <span className="text-zinc-200 font-medium">
                    {payment
                      ? payment.paymentMethod.replace("_", " ")
                      : "JazzCash / EasyPaisa / Bank"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Transaction ID</span>
                  <span className="font-mono text-zinc-200">
                    {payment?.transactionId || "Awaiting receipt"}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.07]">
              {!application ? (
                <button
                  type="button"
                  onClick={() => setActiveModal("booking")}
                  className="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-zinc-400 hover:text-zinc-200 border border-white/[0.08] text-xs font-semibold transition cursor-pointer"
                >
                  Complete Step 01 First →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveModal("payment")}
                  className="w-full py-2.5 px-4 rounded-xl bg-rose-500/10 hover:bg-rose-500 text-rose-300 hover:text-white border border-rose-500/25 text-xs font-semibold transition-all duration-200 cursor-pointer"
                >
                  {payment && payment.status !== "REJECTED"
                    ? "View Receipt Details →"
                    : "Submit Payment Proof →"}
                </button>
              )}
            </div>
          </div>

          {/* Card 3: Cloud Browser Session */}
          <div className="rounded-3xl bg-[#111116] border border-white/[0.09] p-6 flex flex-col justify-between relative overflow-hidden hover:border-violet-500/40 hover:-translate-y-1 transition-all duration-300 shadow-lg">
            <div className="absolute -top-16 -right-16 w-44 h-44 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  03 · Cloud Node
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                    isSessionActive
                      ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/25"
                      : "bg-white/[0.05] text-zinc-400"
                  }`}
                >
                  {isSessionActive ? "Online" : "Locked"}
                </span>
              </div>

              <h2 className="font-display text-xl font-bold text-white mt-3.5">
                {session?.sessionLabel || "UK Browser Instance"}
              </h2>

              <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                Persistent cloud browser with saved tabs and clean UK IP.
                Reconnect anytime from any device.
              </p>

              <div className="mt-4 p-3.5 rounded-2xl bg-[#09090B] border border-white/[0.07] space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Runtime Engine</span>
                  <span className="text-zinc-200 font-medium">
                    Isolated UK Chromium
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">State Retention</span>
                  <span className="text-emerald-400 font-semibold">
                    24/7 Persistent
                  </span>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-5 pt-4 border-t border-white/[0.07]">
              {isSessionActive ? (
                <Link
                  href={`/session/${session.uniqueToken}`}
                  className="btn-shimmer w-full py-2.5 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-md shadow-violet-600/20 transition-all duration-200"
                >
                  Open Cloud Browser →
                </Link>
              ) : (
                <button
                  disabled
                  className="w-full py-2.5 px-4 rounded-xl bg-white/[0.03] border border-white/[0.07] text-zinc-500 text-xs font-semibold cursor-not-allowed"
                >
                  Unlocks After Verification
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 4. Interactive Workspace Hub (Tabs + Checklist) & Expandable FAQ */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-enter-2">
          {/* Left 7 Columns: Interactive Tabbed Guide */}
          <div className="lg:col-span-7 rounded-3xl bg-[#111116] border border-white/[0.09] p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/[0.08]">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-violet-400">
                  Workspace Hub
                </span>
                <h2 className="font-display text-xl font-bold text-white mt-0.5">
                  Infrastructure &amp; readiness
                </h2>
              </div>

              {/* Interactive Pill Tabs */}
              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#09090B] border border-white/[0.08]">
                {[
                  { id: "specs", label: "Cloud Specs" },
                  { id: "accounts", label: "Accounts" },
                  {
                    id: "checklist",
                    label: `Checklist (${completedChecklistCount}/4)`,
                  },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-violet-600 text-white shadow-sm"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab 1: Cloud Architecture Specs */}
            {activeTab === "specs" && (
              <div className="mt-5 space-y-3.5 animate-enter">
                <div className="p-4 rounded-2xl bg-[#09090B] border border-white/[0.07] flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-violet-500/15 border border-violet-500/25 text-violet-300 font-display font-bold text-sm flex items-center justify-center shrink-0">
                    01
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Clean UK Residential Network
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      Every student container routes through a dedicated UK
                      endpoint so booking portals load reliably without regional
                      blocks.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#09090B] border border-white/[0.07] flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-rose-500/15 border border-rose-500/25 text-rose-300 font-display font-bold text-sm flex items-center justify-center shrink-0">
                    02
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Seamless Multi-Device Reconnect
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      Close your tab or switch from desktop to phone anytime —
                      re-opening your unique link restores your exact active
                      session.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#09090B] border border-white/[0.07] flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/25 text-emerald-300 font-display font-bold text-sm flex items-center justify-center shrink-0">
                    03
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Token-Bound Private Isolation
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      Your cloud browser link is cryptographically bound to your
                      verified student account with zero shared cookies.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Official Payment Accounts */}
            {activeTab === "accounts" && (
              <div className="mt-5 space-y-3 animate-enter">
                <p className="text-xs text-zinc-400 mb-2">
                  Transfer <strong className="text-white">PKR 5,000</strong> to
                  any verified account below, then click{" "}
                  <button
                    type="button"
                    onClick={() =>
                      setActiveModal(application ? "payment" : "booking")
                    }
                    className="text-violet-400 hover:underline font-semibold cursor-pointer"
                  >
                    Submit Payment Proof
                  </button>
                  .
                </p>

                {PAYMENT_DIRECTORY.map((acc) => (
                  <div
                    key={acc.method}
                    className="p-4 rounded-2xl bg-[#09090B] border border-white/[0.08] flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">
                          {acc.method}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-violet-500/15 text-violet-300 text-[10px] font-semibold">
                          {acc.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        Account Title: {acc.title}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-violet-300">
                        {acc.number}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(acc.number)}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-[11px] font-semibold text-zinc-200 transition cursor-pointer"
                      >
                        {copiedText === acc.number ? "Copied!" : "Copy"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tab 3: Interactive Pre-Flight Checklist */}
            {activeTab === "checklist" && (
              <div className="mt-5 space-y-3 animate-enter">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-zinc-400">
                    Student Readiness Progress
                  </span>
                  <span className="font-semibold text-violet-400">
                    {Math.round((completedChecklistCount / 4) * 100)}% Ready
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden mb-3">
                  <div
                    className="h-full bg-gradient-to-r from-violet-600 to-rose-400 transition-all duration-300"
                    style={{ width: `${(completedChecklistCount / 4) * 100}%` }}
                  />
                </div>

                {[
                  {
                    key: "licence",
                    label: "UK Provisional / Full Driving Licence Ready",
                    hint: "16-character DVLA driver number required for slot lookup",
                  },
                  {
                    key: "centre",
                    label: "Preferred Test Centre & Backup Date Range Set",
                    hint: "Configured inside Step 01 preferences dialog",
                  },
                  {
                    key: "receipt",
                    label: "Payment Screenshot & Transaction ID Uploaded",
                    hint: "Submitted in Step 02 for fast admin verification",
                  },
                  {
                    key: "browser",
                    label: "Modern Web Browser Ready (Chrome, Safari, Edge)",
                    hint: "No third-party VPN or extensions needed",
                  },
                ].map((item) => {
                  const isChecked = checklist[item.key];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => toggleChecklistItem(item.key)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-200 flex items-start gap-3.5 cursor-pointer ${
                        isChecked
                          ? "bg-violet-500/[0.08] border-violet-500/30"
                          : "bg-[#09090B] border-white/[0.08] hover:border-white/20"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold mt-0.5 shrink-0 transition ${
                          isChecked
                            ? "bg-violet-600 text-white"
                            : "bg-white/[0.05] border border-white/15 text-transparent"
                        }`}
                      >
                        ✓
                      </div>
                      <div>
                        <p
                          className={`text-xs font-semibold ${
                            isChecked ? "text-white" : "text-zinc-300"
                          }`}
                        >
                          {item.label}
                        </p>
                        <p className="text-[11px] text-zinc-500 mt-0.5">
                          {item.hint}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right 5 Columns: Expandable FAQ + Support Footer */}
          <div className="lg:col-span-5 rounded-3xl bg-[#111116] border border-white/[0.09] p-6 sm:p-7">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-400">
              Help &amp; Guidance
            </span>
            <h3 className="font-display text-xl font-bold text-white mt-0.5 mb-4">
              Questions, answered.
            </h3>

            <div className="divide-y divide-white/[0.08]">
              {FAQS.map((item) => (
                <details
                  key={item.q}
                  className="group py-3.5 first:pt-0 last:pb-0"
                >
                  <summary className="flex items-center justify-between gap-3 text-xs font-semibold text-zinc-200 hover:text-white cursor-pointer list-none">
                    <span>{item.q}</span>
                    <span className="w-5 h-5 rounded-full bg-white/[0.05] flex items-center justify-center text-violet-400 text-sm shrink-0 transition-transform duration-200 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-2.5 text-xs text-zinc-400 leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs">
              <span className="text-zinc-400">Need direct assistance?</span>
              <Link
                href="/contact"
                className="font-semibold text-violet-400 hover:text-violet-300 transition"
              >
                Contact Support →
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* 5. Centered Screen Overlay Dialog Box (Zero White Scrollbar) */}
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
                  if (!payment || payment.status === "REJECTED") {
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
