"use client";

import { useState } from "react";
import Link from "next/link";

const SUPPORT_TOPICS = [
  { value: "PAYMENT_VERIFICATION", label: "Payment Verification / TID" },
  { value: "CLOUD_BROWSER_ACCESS", label: "UK Cloud Browser Session" },
  { value: "BOOKING_PREFERENCES", label: "Test Centre & Date Changes" },
  { value: "GENERAL_INQUIRY", label: "General Question" },
];

const DIRECT_CHANNELS = [
  {
    title: "WhatsApp Priority Desk",
    detail: "+92 300-1234567",
    copyValue: "+923001234567",
    note: "Fastest for receipt & session activation checks",
    badge: "10 AM – 10 PM PKT",
  },
  {
    title: "Support Email",
    detail: "support@studentcloud.io",
    copyValue: "support@studentcloud.io",
    note: "For detailed account or billing queries",
    badge: "24/7 Inbox",
  },
];

export default function ContactClient({ user }) {
  const [category, setCategory] = useState("PAYMENT_VERIFICATION");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copiedKey, setCopiedKey] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState("");

  const handleCopy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(value);
      setTimeout(() => setCopiedKey(""), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (trimmedSubject.length < 4) {
      setError("Please enter a short subject (at least 4 characters).");
      return;
    }

    if (trimmedMessage.length < 15) {
      setError("Please describe your issue in at least 15 characters.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/student/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          subject: trimmedSubject,
          message: trimmedMessage,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Could not submit your message.");
        setIsSubmitting(false);
        return;
      }

      setSubmittedTicket(data.ticketNumber);
      setSubject("");
      setMessage("");
      setIsSubmitting(false);
    } catch {
      setError("Network error. Please check your internet connection.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Top Header */}
      <section className="rounded-3xl bg-[#111116] border border-white/10 p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] relative overflow-hidden animate-enter">
        <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 bg-amber-500/12 rounded-full blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-24 right-10 w-72 h-72 bg-violet-600/15 rounded-full blur-[110px]" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span>Student Support Desk</span>
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              Need help with your{" "}
              <span className="italic text-violet-400">cloud session</span>?
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Submit a support ticket directly from your verified account or
              message our priority desk for payment and container assistance.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/dashboard"
              className="px-4 py-2.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-semibold text-zinc-300 hover:text-white transition"
            >
              ← Workspace Dashboard
            </Link>
            <Link
              href="/blog"
              className="px-4 py-2.5 rounded-2xl bg-violet-500/10 hover:bg-violet-600 text-violet-300 hover:text-white border border-violet-500/25 text-xs font-semibold transition"
            >
              Read Guides →
            </Link>
          </div>
        </div>
      </section>

      {/* 2-Column Support Ticket Form + Direct Channels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-enter-1">
        {/* Left 7 Columns: Support Ticket Form */}
        <div className="lg:col-span-7 rounded-3xl bg-[#111116] border border-white/10 p-6 sm:p-8 shadow-xl">
          {submittedTicket ? (
            <div className="py-6 text-center space-y-4 animate-enter">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 mx-auto flex items-center justify-center text-lg font-bold">
                ✓
              </div>

              <div className="space-y-1.5">
                <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-violet-500/15 text-violet-300 border border-violet-500/25">
                  Ticket #{submittedTicket}
                </span>
                <h2 className="font-display text-2xl font-bold text-white pt-1">
                  Support Request Received
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
                  Thank you,{" "}
                  <span className="text-zinc-200 font-medium">
                    {user.fullName}
                  </span>
                  . Our team has logged your request and will reply to{" "}
                  <span className="text-zinc-200">{user.email}</span> shortly.
                </p>
              </div>

              <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setSubmittedTicket("")}
                  className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition cursor-pointer"
                >
                  Send Another Message
                </button>
                <Link
                  href="/dashboard"
                  className="px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-300 text-xs font-semibold transition"
                >
                  Back to Dashboard
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-violet-400">
                  Direct Ticket
                </span>
                <h2 className="font-display text-xl font-bold text-white mt-0.5">
                  Send a message to support
                </h2>
              </div>

              {error && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-medium text-red-300">
                  {error}
                </div>
              )}

              {/* Pre-filled Verified Student Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                    Student Name
                  </label>
                  <input
                    type="text"
                    disabled
                    value={user.fullName}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B]/70 border border-white/[0.07] text-xs font-medium text-zinc-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                    Account Email
                  </label>
                  <input
                    type="email"
                    disabled
                    value={user.email}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B]/70 border border-white/[0.07] text-xs font-medium text-zinc-400"
                  />
                </div>
              </div>

              {/* Topic Selector Pills */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                  Topic Category
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SUPPORT_TOPICS.map((topic) => {
                    const isSelected = category === topic.value;
                    return (
                      <button
                        key={topic.value}
                        type="button"
                        onClick={() => setCategory(topic.value)}
                        className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-violet-600/20 text-white border-violet-500"
                            : "bg-[#09090B] text-zinc-400 border-white/10 hover:border-white/25 hover:text-zinc-200"
                        }`}
                      >
                        {topic.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  maxLength={140}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Payment TID 098765432112 verification update"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 transition"
                />
              </div>

              {/* Message */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    Message Details
                  </label>
                  <span className="text-[11px] text-zinc-500">
                    {message.length}/2000
                  </span>
                </div>
                <textarea
                  rows={4}
                  required
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Include your Transaction ID, preferred test centre, or any issue you're experiencing..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 transition resize-none"
                />
              </div>

              <div className="pt-1 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:bg-violet-600/50 text-white text-xs font-semibold shadow-lg shadow-violet-600/25 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  {isSubmitting
                    ? "Submitting Ticket..."
                    : "Submit Support Ticket →"}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right 5 Columns: Direct Channels & Infrastructure Status */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-[#111116] border border-white/10 p-6 space-y-4 shadow-xl">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                Direct Channels
              </span>
              <h2 className="font-display text-xl font-bold text-white mt-0.5">
                Quick contact options
              </h2>
            </div>

            <div className="space-y-3">
              {DIRECT_CHANNELS.map((ch) => (
                <div
                  key={ch.title}
                  className="p-4 rounded-2xl bg-[#09090B] border border-white/[0.08] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">
                      {ch.title}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-violet-500/15 text-violet-300 text-[10px] font-semibold">
                      {ch.badge}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-zinc-200">
                      {ch.detail}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(ch.copyValue)}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-[11px] font-semibold text-zinc-200 transition cursor-pointer"
                    >
                      {copiedKey === ch.copyValue ? "Copied!" : "Copy"}
                    </button>
                  </div>

                  <p className="text-[11px] text-zinc-500">{ch.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Live System Status Card */}
          <div className="rounded-3xl bg-[#111116] border border-white/10 p-6 space-y-3.5 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white">
                UK Cloud Infrastructure
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 text-[10px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                All Nodes Operational
              </span>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/[0.07] text-xs">
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">UK-LON Gateway</span>
                <span className="font-mono text-emerald-400">
                  Online · 99.9%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Payment Verification</span>
                <span className="text-zinc-200">Active (Same-Day)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
