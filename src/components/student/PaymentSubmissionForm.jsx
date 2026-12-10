"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const PAYMENT_ACCOUNTS = {
  JAZZCASH: {
    label: "JazzCash Mobile Account",
    accountTitle: "Student Cloud Services",
    accountNumber: "0300-1234567",
    feePkr: 5000,
  },
  EASYPAISA: {
    label: "EasyPaisa Mobile Account",
    accountTitle: "Student Cloud Services",
    accountNumber: "0345-7654321",
    feePkr: 5000,
  },
  BANK_TRANSFER: {
    label: "Meezan Bank / Raast Transfer",
    accountTitle: "Student Cloud Services Pvt Ltd",
    accountNumber: "PK36MEZN0001230104567890",
    feePkr: 5000,
  },
};

export default function PaymentSubmissionForm({
  hasApplication,
  existingPayment,
  onCancel,
}) {
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState("JAZZCASH");
  const [transactionId, setTransactionId] = useState("");
  const [receiptFile, setReceiptFile] = useState(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedAccount = PAYMENT_ACCOUNTS[paymentMethod];

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(selectedAccount.accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission issues
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!receiptFile) {
      setError("Please attach your payment receipt screenshot.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("paymentMethod", paymentMethod);
      formData.append("amount", selectedAccount.feePkr.toString());
      formData.append("transactionId", transactionId.trim());
      formData.append("receipt", receiptFile);

      const res = await fetch("/api/student/payment", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Payment submission failed.");
        setIsSubmitting(false);
        return;
      }

      setTransactionId("");
      setReceiptFile(null);
      setIsSubmitting(false);
      router.refresh();
    } catch {
      setError("Network error. Please check your connection and try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-3xl bg-[#111116] border border-white/15 overflow-hidden">
      {/* Dialog Header */}
      <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/25">
              Step 02 · Verification
            </span>
            <h2 className="font-display text-lg sm:text-xl font-bold text-white">
              Verify payment &amp; unlock session
            </h2>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Transfer PKR 5,000 via JazzCash, EasyPaisa, or Bank Transfer and
            upload your screenshot.
          </p>
        </div>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close dialog"
            className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-zinc-400 hover:text-white flex items-center justify-center text-sm transition cursor-pointer shrink-0"
          >
            ✕
          </button>
        )}
      </div>

      <div className="p-5 sm:p-6">
        {!hasApplication && (
          <div className="p-5 rounded-2xl bg-[#09090B] border border-white/[0.08] text-center">
            <p className="text-sm font-semibold text-zinc-200">
              Complete Step 01 First
            </p>
            <p className="text-xs text-zinc-400 mt-1">
              Save your Booking Preferences first to unlock payment submission.
            </p>
          </div>
        )}

        {hasApplication &&
          existingPayment &&
          existingPayment.status !== "REJECTED" && (
            <div className="p-5 rounded-2xl bg-[#09090B] border border-white/[0.08] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    Submitted Payment Record
                  </p>
                  <p className="text-base font-bold text-white mt-0.5">
                    PKR {existingPayment.amount.toLocaleString()}{" "}
                    <span className="text-xs font-normal text-zinc-400">
                      via {existingPayment.paymentMethod.replace("_", " ")}
                    </span>
                  </p>
                </div>

                {existingPayment.status === "APPROVED" ? (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/15 text-violet-300 border border-violet-500/25">
                    Payment Verified
                  </span>
                ) : (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/25">
                    Pending Admin Verification
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-white/[0.08] text-xs">
                <div>
                  <span className="text-zinc-400">Transaction ID:</span>{" "}
                  <span className="font-mono font-semibold text-white">
                    {existingPayment.transactionId}
                  </span>
                </div>
                <div>
                  <span className="text-zinc-400">Receipt Proof:</span>{" "}
                  <a
                    href={existingPayment.receiptUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-violet-400 hover:underline"
                  >
                    View Screenshot ↗
                  </a>
                </div>
              </div>
            </div>
          )}

        {hasApplication &&
          (!existingPayment || existingPayment.status === "REJECTED") && (
            <div className="space-y-4">
              {existingPayment?.status === "REJECTED" && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300">
                  <p className="font-bold">Previous Payment Rejected</p>
                  <p className="mt-0.5">
                    Reason:{" "}
                    {existingPayment.rejectionReason ||
                      "Receipt could not be verified. Please submit valid proof."}
                  </p>
                </div>
              )}

              {error && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-medium text-red-300">
                  {error}
                </div>
              )}

              {/* Payment Method Selector */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {Object.entries(PAYMENT_ACCOUNTS).map(([key]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setPaymentMethod(key);
                        setCopied(false);
                      }}
                      className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all duration-200 cursor-pointer ${
                        paymentMethod === key
                          ? "bg-violet-600 text-white border-violet-500 shadow-md shadow-violet-600/20"
                          : "bg-[#09090B] text-zinc-300 border-white/10 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {key === "JAZZCASH"
                        ? "JazzCash"
                        : key === "EASYPAISA"
                          ? "EasyPaisa"
                          : "Bank / Raast"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Account Details Box */}
              <div className="p-4 rounded-2xl bg-[#09090B] border border-violet-500/20 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="text-[11px] text-zinc-400 block">
                    Account Title
                  </span>
                  <span className="font-semibold text-white mt-0.5 block">
                    {selectedAccount.accountTitle}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-zinc-400 block">
                    Account / IBAN Number
                  </span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="font-mono font-bold text-violet-300 truncate">
                      {selectedAccount.accountNumber}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyAccount}
                      className="px-2 py-0.5 rounded-md bg-white/[0.06] hover:bg-white/[0.12] text-[10px] font-semibold text-zinc-200 transition cursor-pointer shrink-0"
                    >
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
                <div>
                  <span className="text-[11px] text-zinc-400 block">
                    Payable Fee
                  </span>
                  <span className="font-bold text-rose-400 mt-0.5 block">
                    PKR {selectedAccount.feePkr.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Proof Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                      Transaction ID (TID)
                    </label>
                    <input
                      type="text"
                      required
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      placeholder="e.g. 098765432112"
                      className="w-full px-3.5 py-2.5 bg-[#09090B] border border-white/10 rounded-xl text-sm font-mono text-white placeholder:font-sans placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                      Payment Screenshot (JPG / PNG)
                    </label>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      required
                      onChange={(e) =>
                        setReceiptFile(e.target.files?.[0] || null)
                      }
                      className="w-full px-3 py-2 bg-[#09090B] border border-white/10 rounded-xl text-xs text-zinc-300 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-violet-500/15 file:text-violet-300 hover:file:bg-violet-500/25 transition cursor-pointer"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                  {onCancel && (
                    <button
                      type="button"
                      onClick={onCancel}
                      className="px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 text-xs font-semibold transition cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 bg-violet-600 hover:bg-violet-500 disabled:bg-violet-600/50 text-white text-xs font-semibold rounded-xl shadow-md shadow-violet-600/20 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
                  >
                    {isSubmitting
                      ? "Uploading Receipt..."
                      : "Submit Payment Proof"}
                  </button>
                </div>
              </form>
            </div>
          )}
      </div>
    </div>
  );
}
