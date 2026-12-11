"use client";

import { useState, useEffect, useMemo } from "react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Chip from "@/components/ui/Chip";
import Stepper from "@/components/ui/Stepper";
import DatePicker from "@/components/ui/DatePicker";

const COUNTRY_CODES = ["+44", "+92", "+1", "+353", "+61"];

function toYMD(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addMonths(date, months) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

export default function BookingFlowModal({
  isOpen,
  onClose,
  user,
  initialApplication,
  onLaunched,
}) {
  const todayYMD = useMemo(() => toYMD(new Date()), []);
  const maxYMD = useMemo(() => toYMD(addMonths(new Date(), 5)), []);

  const [step, setStep] = useState(1);

  // Step 1 state
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedCentres, setSelectedCentres] = useState([]);
  const [startDate, setStartDate] = useState(() =>
    initialApplication?.startDate
      ? initialApplication.startDate.slice(0, 10)
      : todayYMD
  );
  const [endDate, setEndDate] = useState(() =>
    initialApplication?.endDate
      ? initialApplication.endDate.slice(0, 10)
      : todayYMD
  );
  const [step1Error, setStep1Error] = useState("");

  // Step 2 state
  const [extraPhones, setExtraPhones] = useState(() =>
    initialApplication?.alertNumbers?.length > 0
      ? initialApplication.alertNumbers
      : []
  );
  const [step2Error, setStep2Error] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Step 3 state
  const [agreedTerms, setAgreedTerms] = useState(() =>
    Boolean(initialApplication?.agreedTerms)
  );
  const [showTermsInfo, setShowTermsInfo] = useState(false);
  const [step3Error, setStep3Error] = useState("");

  // Step 4 state
  const [progress, setProgress] = useState(15);

  // Live-fetch matching UK/England cities as user types
  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsSearching(true);
      setHasSearched(true);
      setStep1Error("");
      try {
        const res = await fetch(
          `/api/student/centres?q=${encodeURIComponent(q)}`,
          { signal: controller.signal }
        );
        const data = await res.json();
        setSearchResults(Array.isArray(data.results) ? data.results : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setSearchResults([]);
          setStep1Error("Could not search centres. Please try again.");
        }
      } finally {
        setIsSearching(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery]);

  const handleClose = () => {
    setStep(1);
    setStep1Error("");
    setStep2Error("");
    setStep3Error("");
    onClose();
  };

  const handleFindCentres = async (e) => {
    if (e) e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;

    setIsSearching(true);
    setHasSearched(true);
    setStep1Error("");
    try {
      const res = await fetch(
        `/api/student/centres?q=${encodeURIComponent(q)}`
      );
      const data = await res.json();
      setSearchResults(Array.isArray(data.results) ? data.results : []);
    } catch {
      setSearchResults([]);
      setStep1Error("Could not search centres. Please try again.");
    } finally {
      setIsSearching(false);
    }
  };

  const toggleCentre = (centre) => {
    setStep1Error("");
    setSelectedCentres((prev) => {
      const exists = prev.some((c) => c.id === centre.id);
      if (exists) {
        return prev.filter((c) => c.id !== centre.id);
      }
      return [...prev, centre];
    });
  };

  const handleStartDateChange = (newStart) => {
    setStartDate(newStart);
    if (endDate < newStart) {
      setEndDate(newStart);
    }
    setStep1Error("");
  };

  const handleEndDateChange = (newEnd) => {
    setEndDate(newEnd);
    setStep1Error("");
  };

  const isStep1Valid =
    selectedCentres.length > 0 &&
    Boolean(startDate) &&
    Boolean(endDate) &&
    startDate >= todayYMD &&
    endDate >= startDate;

  const handleStep1Next = () => {
    if (!isStep1Valid) {
      setStep1Error("Select at least one test centre and a valid date range.");
      return;
    }
    setStep(2);
  };

  const handleAddPerson = () => {
    if (extraPhones.length >= 2) return;
    setExtraPhones((prev) => [
      ...prev,
      { name: "", countryCode: "+44", number: "" },
    ]);
    setStep2Error("");
  };

  const handleUpdateExtraPhone = (index, field, value) => {
    setExtraPhones((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
    setStep2Error("");
  };

  const handleRemoveExtraPhone = (index) => {
    setExtraPhones((prev) => prev.filter((_, idx) => idx !== index));
    setStep2Error("");
  };

  const handleStep2Continue = async () => {
    // Validate any added extra numbers
    for (let i = 0; i < extraPhones.length; i++) {
      const digits = extraPhones[i].number.replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 15) {
        setStep2Error(
          `Please enter a valid mobile number for person ${i + 1} (7–15 digits).`
        );
        return;
      }
    }

    setIsSaving(true);
    setStep2Error("");
    try {
      const res = await fetch("/api/student/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          centres: selectedCentres,
          startDate,
          endDate,
          alertNumbers: extraPhones,
          agreedTerms,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStep2Error(data.error || "Failed to save preferences.");
        return;
      }
      setStep(3);
    } catch {
      setStep2Error("Network error while saving preferences.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleLaunchBrowser = async () => {
    if (!agreedTerms) return;
    setStep3Error("");
    setStep(4);
    setProgress(22);

    try {
      // Save agreedTerms and activate browser session
      await fetch("/api/student/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          centres: selectedCentres,
          startDate,
          endDate,
          alertNumbers: extraPhones,
          agreedTerms: true,
        }),
      });

      setProgress(60);

      const sessionRes = await fetch("/api/student/browser-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          centres: selectedCentres,
          startDate,
          endDate,
        }),
      });

      const sessionData = await sessionRes.json();
      setProgress(100);

      setTimeout(() => {
        onLaunched({
          centres: selectedCentres,
          startDate,
          endDate,
          alertNumbers: extraPhones,
          session: sessionData.session || null,
          foundSlot: sessionData.foundSlot || null,
          sharePath: sessionData.sharePath || "",
        });
      }, 900);
    } catch {
      setStep(3);
      setStep3Error("Could not establish connection. Please try again.");
    }
  };

  const stepTitles = {
    1: "Booking Preferences",
    2: "Who should we alert?",
    3: "Your AI-powered cloud browser",
    4: "Connecting...",
  };

  const hasEnteredData =
    selectedCentres.length > 0 || extraPhones.length > 0 || searchQuery.trim().length > 0;

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      showBack={step === 2 || step === 3}
      onBack={() => setStep((s) => Math.max(1, s - 1))}
      title={stepTitles[step]}
      headerExtra={<Stepper currentStep={step} totalSteps={4} />}
      confirmOnClose={hasEnteredData && step < 4}
    >
      {/* STEP 1: Booking Preferences */}
      {step === 1 && (
        <div className="space-y-5">
          <div>
            <label
              htmlFor="centre-search"
              className="block text-xs font-semibold text-[#3A3E3A] mb-1.5"
            >
              Test Centre
            </label>

            {/* Selected Centre Chips */}
            {selectedCentres.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-2.5">
                {selectedCentres.map((centre) => (
                  <Chip
                    key={centre.id}
                    label={centre.name}
                    sublabel={centre.postcode}
                    onRemove={() => toggleCentre(centre)}
                  />
                ))}
              </div>
            )}

            {/* Search Input + Find Button */}
            <form onSubmit={handleFindCentres} className="flex gap-2">
              <input
                id="centre-search"
                type="text"
                autoComplete="off"
                value={searchQuery}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchQuery(val);
                  if (!val.trim()) {
                    setSearchResults([]);
                    setHasSearched(false);
                  }
                }}
                placeholder="Postcode or test centre name"
                className="flex-1 min-w-0 h-11 px-3.5 rounded-xl bg-white border border-[#DDD8CE] text-sm text-[#181A18] placeholder:text-[#8A8F8A] focus:outline-none focus:border-[#14573F] focus:ring-1 focus:ring-[#14573F]"
              />
              <button
                type="submit"
                disabled={!searchQuery.trim() || isSearching}
                className="h-11 px-4 rounded-xl bg-[#14573F] hover:bg-[#0F4532] disabled:bg-[#95B6A8] disabled:cursor-not-allowed text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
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
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <span>{isSearching ? "..." : "Find"}</span>
              </button>
            </form>

            {/* Search Results */}
            {isSearching && (
              <div className="mt-2.5 p-4 rounded-xl bg-white border border-[#ECE8DF] text-xs text-[#5C615C] flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border-2 border-[#14573F]/25 border-t-[#14573F] animate-spin" />
                <span>Searching UK DVSA test centres...</span>
              </div>
            )}

            {!isSearching && hasSearched && searchResults.length === 0 && (
              <div className="mt-2.5 p-4 rounded-xl bg-white border border-[#ECE8DF] text-xs text-[#5C615C]">
                No test centres matched &ldquo;{searchQuery.trim()}&rdquo;. Try
                e.g. <strong>Swansea</strong>, <strong>SA1</strong>, or{" "}
                <strong>London</strong>.
              </div>
            )}

            {!isSearching && searchResults.length > 0 && (
              <div className="mt-2.5 max-h-48 overflow-y-auto rounded-xl bg-white border border-[#E5E1D8] divide-y divide-[#EFECE4]">
                {searchResults.map((centre) => {
                  const isSelected = selectedCentres.some(
                    (c) => c.id === centre.id
                  );
                  return (
                    <button
                      key={centre.id}
                      type="button"
                      onClick={() => toggleCentre(centre)}
                      className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                        isSelected ? "bg-[#E6EFE9]/60" : "hover:bg-[#F7F5F0]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <svg
                          className="w-4 h-4 text-[#14573F] shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#181A18] truncate">
                            {centre.name}
                          </p>
                          <p className="text-xs text-[#6F746F]">
                            {centre.postcode}
                            {typeof centre.distanceMiles === "number" && (
                              <span className="ml-1.5 text-[#14573F] font-medium">
                                · {centre.distanceMiles} miles away
                              </span>
                            )}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs font-medium text-[#5C615C]">
                          £50.00 service fee
                        </span>
                        <span
                          className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                            isSelected
                              ? "bg-[#14573F] border-[#14573F] text-white"
                              : "border-[#CFC9BC] bg-white"
                          }`}
                        >
                          {isSelected && (
                            <svg
                              className="w-3 h-3"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth="3"
                              aria-hidden="true"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          )}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Date Range */}
          <div>
            <p className="text-xs font-semibold text-[#3A3E3A] mb-2">
              Date Range
            </p>
            <div className="grid grid-cols-2 gap-3">
              <DatePicker
                id="booking-from-date"
                label="From"
                value={startDate}
                onChange={handleStartDateChange}
                minDate={todayYMD}
                maxDate={maxYMD}
              />
              <DatePicker
                id="booking-to-date"
                label="To"
                value={endDate}
                onChange={handleEndDateChange}
                minDate={startDate || todayYMD}
                maxDate={maxYMD}
              />
            </div>
          </div>

          {step1Error && (
            <p className="text-xs font-medium text-rose-600" role="alert">
              {step1Error}
            </p>
          )}

          <Button onClick={handleStep1Next} disabled={!isStep1Valid}>
            Next
          </Button>
        </div>
      )}

      {/* STEP 2: Who should we alert? */}
      {step === 2 && (
        <div className="space-y-4">
          {/* Info Box */}
          <div className="p-3.5 rounded-2xl bg-[#E6EFE9]/75 border border-[#C6DDD0] flex items-start gap-2.5">
            <svg
              className="w-4 h-4 text-[#14573F] shrink-0 mt-0.5"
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
            <p className="text-xs text-[#18382B] leading-relaxed">
              Add a partner, parent or friend so they receive the same AI
              prediction signal and can help make sure you don&apos;t miss it.
            </p>
          </div>

          {/* Your mobile (read-only) */}
          <div>
            <label
              htmlFor="your-mobile"
              className="block text-xs font-semibold text-[#3A3E3A] mb-1.5"
            >
              Your mobile
            </label>
            <input
              id="your-mobile"
              type="tel"
              readOnly
              value={user?.phone || "+44 7700 900123"}
              className="w-full h-11 px-3.5 rounded-xl bg-[#F2EFE8] border border-[#E5E1D8] text-sm font-medium text-[#4B504B] cursor-not-allowed focus:outline-none"
            />
            <p className="mt-1 text-[11px] text-[#6F746F]">
              Your account number — always alerted. Change it on your profile.
            </p>
          </div>

          {/* Extra Alert Numbers */}
          {extraPhones.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-white border border-[#E5E1D8] space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#181A18]">
                  Additional contact {idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemoveExtraPhone(idx)}
                  className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
              <input
                type="text"
                value={item.name}
                onChange={(e) =>
                  handleUpdateExtraPhone(idx, "name", e.target.value)
                }
                placeholder="Name (optional, e.g. Mum)"
                aria-label={`Contact ${idx + 1} name`}
                className="w-full h-10 px-3 rounded-xl bg-[#FCFBF8] border border-[#DDD8CE] text-sm text-[#181A18] placeholder:text-[#8A8F8A] focus:outline-none focus:border-[#14573F]"
              />
              <div className="flex gap-2">
                <select
                  value={item.countryCode}
                  onChange={(e) =>
                    handleUpdateExtraPhone(idx, "countryCode", e.target.value)
                  }
                  aria-label={`Contact ${idx + 1} country code`}
                  className="h-10 px-2.5 rounded-xl bg-[#FCFBF8] border border-[#DDD8CE] text-sm font-medium text-[#181A18] focus:outline-none focus:border-[#14573F]"
                >
                  {COUNTRY_CODES.map((code) => (
                    <option key={code} value={code}>
                      {code}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  value={item.number}
                  onChange={(e) =>
                    handleUpdateExtraPhone(idx, "number", e.target.value)
                  }
                  placeholder="7700 900456"
                  aria-label={`Contact ${idx + 1} mobile number`}
                  className="flex-1 min-w-0 h-10 px-3 rounded-xl bg-[#FCFBF8] border border-[#DDD8CE] text-sm text-[#181A18] placeholder:text-[#8A8F8A] focus:outline-none focus:border-[#14573F]"
                />
              </div>
            </div>
          ))}

          {extraPhones.length < 2 && (
            <button
              type="button"
              onClick={handleAddPerson}
              className="w-full h-11 rounded-xl border border-dashed border-[#14573F]/45 text-sm font-semibold text-[#14573F] hover:bg-[#E6EFE9]/60 transition-colors cursor-pointer"
            >
              + Add someone else
            </button>
          )}

          {/* Yellow Warning Box */}
          <div className="p-3.5 rounded-2xl bg-[#FFF8DC] border border-[#F3DF9B] flex items-start gap-2.5">
            <svg
              className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <p className="text-xs text-[#7C4D00] leading-relaxed">
              We recommend 3 numbers: yours plus two people who can reach you.
              You&apos;ve added <strong>{1 + extraPhones.length}</strong>. The
              more phones that buzz, the less likely a slot is missed.
            </p>
          </div>

          <p className="text-[11px] text-[#6F746F] leading-relaxed">
            One list for your account: these are saved to your profile and used
            by every browser you run. Change them here or on your profile page —
            both show the same numbers.
          </p>

          {step2Error && (
            <p className="text-xs font-medium text-rose-600" role="alert">
              {step2Error}
            </p>
          )}

          <Button onClick={handleStep2Continue} disabled={isSaving}>
            {isSaving ? "Saving..." : "Continue"}
          </Button>
        </div>
      )}

      {/* STEP 3: Payment Summary */}
      {step === 3 && (
        <div className="space-y-4">
          <div className="space-y-2 text-sm text-[#3A3E3A] leading-relaxed">
            <p>
              Your AI-powered cloud browser stays on the booking site and alerts
              you to matching test slots. You complete the booking yourself.
            </p>
            <p className="font-medium text-[#181A18]">
              No prepay. Pay for your cloud browser and AI alerts after your
              booking is confirmed.
            </p>
          </div>

          {/* Price Card */}
          <div className="p-4 rounded-2xl bg-white border border-[#E5E1D8] flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#5C615C]">
                Cloud browser &amp; AI alerts
              </p>
              <p className="text-xs text-[#6F746F] mt-0.5">
                Charged only after confirmation
              </p>
            </div>
            <p className="font-display text-3xl font-semibold text-[#14573F]">
              £50.00
            </p>
          </div>

          <div className="text-xs text-[#5C615C] leading-relaxed">
            No confirmed booking, no service fee. You pay the DVSA test fee
            separately.{" "}
            <button
              type="button"
              onClick={() => setShowTermsInfo((prev) => !prev)}
              className="text-[#14573F] font-semibold underline cursor-pointer"
            >
              Payment and refund terms
            </button>
          </div>

          {showTermsInfo && (
            <div className="p-3 rounded-xl bg-[#F2EFE8] border border-[#E5E1D8] text-xs text-[#3A3E3A] leading-relaxed">
              You are only billed the £50.00 service fee once a practical driving
              test booking is confirmed in your cloud browser session. If no
              booking is made, you pay £0.
            </div>
          )}

          {/* Agreement Checkbox */}
          <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-[#E5E1D8] cursor-pointer">
            <input
              type="checkbox"
              checked={agreedTerms}
              onChange={(e) => setAgreedTerms(e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-[#14573F] rounded cursor-pointer shrink-0"
            />
            <span className="text-xs font-medium text-[#181A18] leading-relaxed">
              I agree to pay £50.00 for my cloud browser and AI alerts after my
              booking is confirmed.
            </span>
          </label>

          {step3Error && (
            <p className="text-xs font-medium text-rose-600" role="alert">
              {step3Error}
            </p>
          )}

          <Button onClick={handleLaunchBrowser} disabled={!agreedTerms}>
            Launch browser
          </Button>
        </div>
      )}

      {/* STEP 4: Connecting Screen */}
      {step === 4 && (
        <div className="py-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[#E6EFE9] text-[#14573F] flex items-center justify-center mx-auto">
            <svg
              className="w-7 h-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold text-[#181A18]">
              Finding your test date...
            </h3>
            <p className="text-sm text-[#5C615C] mt-1">
              Running backend automation for your selected centres
            </p>
          </div>

          <div className="w-full h-3.5 rounded-full bg-[#E6EFE9] overflow-hidden border border-[#C6DDD0]">
            <div
              className="h-full bg-[#14573F] progress-striped rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </Modal>
  );
}
