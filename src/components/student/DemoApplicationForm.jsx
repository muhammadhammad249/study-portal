"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const POPULAR_CENTRES = [
  "Manchester (Cheetham Hill)",
  "Birmingham (Garretts Green)",
  "London (Wood Green)",
  "Leeds",
  "Glasgow (Shieldhall)",
];

export default function DemoApplicationForm({
  initialApplication,
  isLocked,
  onSuccess,
  onCancel,
}) {
  const router = useRouter();
  const today = new Date().toISOString().split("T")[0];

  const formatDateInput = (dateValue) => {
    if (!dateValue) return "";
    return new Date(dateValue).toISOString().split("T")[0];
  };

  const [formData, setFormData] = useState({
    licenceNumber: initialApplication?.licenceNumber || "",
    preferredLocation: initialApplication?.preferredLocation || "",
    startDate: formatDateInput(initialApplication?.startDate),
    endDate: formatDateInput(initialApplication?.endDate),
  });

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === "startDate" && updated.endDate && updated.endDate < value) {
        updated.endDate = value;
      }
      return updated;
    });
  };

  const handleCentreSelect = (centre) => {
    if (isLocked) return;
    setFormData((prev) => ({ ...prev, preferredLocation: centre }));
  };

  const getDaySpan = () => {
    if (!formData.startDate || !formData.endDate) return null;
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;
    return diff > 0 ? diff : null;
  };

  const daySpan = getDaySpan();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || isLocked) return;

    setError("");

    if (formData.endDate < formData.startDate) {
      setError("End date cannot be earlier than start date.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/student/application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to save booking details.");
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      router.refresh();
      if (onSuccess) onSuccess();
    } catch {
      setError("Network error. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-3xl bg-[#111116] border border-white/15 overflow-hidden">
      {/* Dialog Header */}
      <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-violet-500/15 text-violet-300 border border-violet-500/25">
              Step 01 · Preferences
            </span>
            <h2 className="font-display text-lg sm:text-xl font-bold text-white">
              Choose your test centre &amp; dates
            </h2>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Enter your driving licence number, preferred location, and
            availability window.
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

      {/* Dialog Body */}
      <div className="p-5 sm:p-6">
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-medium text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Quick Centre Pills */}
          {!isLocked && (
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Popular UK Test Centres
              </span>
              <div className="flex flex-wrap gap-2">
                {POPULAR_CENTRES.map((centre) => {
                  const isSelected = formData.preferredLocation === centre;
                  return (
                    <button
                      key={centre}
                      type="button"
                      onClick={() => handleCentreSelect(centre)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-violet-600 text-white border-violet-500"
                          : "bg-[#09090B] text-zinc-300 border-white/10 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {centre}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                Driving Licence Number
              </label>
              <input
                type="text"
                name="licenceNumber"
                required
                disabled={isLocked}
                value={formData.licenceNumber}
                onChange={handleChange}
                placeholder="e.g. SMITH901234AB9CD"
                className="w-full px-3.5 py-2.5 bg-[#09090B] border border-white/10 rounded-xl text-sm font-medium uppercase text-white placeholder:normal-case placeholder:font-normal placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 disabled:opacity-50 transition"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                Preferred Centre / Location
              </label>
              <input
                type="text"
                name="preferredLocation"
                required
                disabled={isLocked}
                value={formData.preferredLocation}
                onChange={handleChange}
                placeholder="Select above or type any UK centre"
                className="w-full px-3.5 py-2.5 bg-[#09090B] border border-white/10 rounded-xl text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 disabled:opacity-50 transition"
              />
            </div>
          </div>

          {/* Date Window */}
          <div className="p-4 rounded-2xl bg-[#09090B] border border-white/[0.08] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-zinc-200">
                Availability Date Window
              </p>
              {daySpan && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-violet-500/15 text-violet-300 border border-violet-500/25">
                  {daySpan} {daySpan === 1 ? "Day" : "Days"} Selected
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">
                  From Date
                </label>
                <input
                  type="date"
                  name="startDate"
                  required
                  min={today}
                  disabled={isLocked}
                  value={formData.startDate}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2 bg-[#111116] border border-white/10 rounded-xl text-sm text-white [color-scheme:dark] focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 disabled:opacity-50 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">
                  To Date
                </label>
                <input
                  type="date"
                  name="endDate"
                  required
                  min={formData.startDate || today}
                  disabled={isLocked}
                  value={formData.endDate}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2 bg-[#111116] border border-white/10 rounded-xl text-sm text-white [color-scheme:dark] focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 disabled:opacity-50 transition"
                />
              </div>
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

            {!isLocked && (
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-violet-600 hover:bg-violet-500 disabled:bg-violet-600/50 text-white text-xs font-semibold rounded-xl shadow-md shadow-violet-600/20 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                {isSubmitting
                  ? "Saving..."
                  : initialApplication
                    ? "Save Changes"
                    : "Save & Continue to Payment →"}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
