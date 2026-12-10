"use client";

import { useState } from "react";

const CENTRE_DATA = {
  Bedford: {
    slots: 195,
    leadDays: 40,
    bestDays: "Tuesday, Friday, Saturday",
    bestHours: "9am, 11am, 10am",
    hours: [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 94, 8, 92, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
    days: [0, 0, 102, 0, 0, 92, 1],
  },
  Aylesbury: {
    slots: 142,
    leadDays: 34,
    bestDays: "Monday, Wednesday, Friday",
    bestHours: "8am, 10am, 2pm",
    hours: [
      0, 0, 0, 0, 0, 0, 0, 0, 48, 12, 64, 0, 0, 0, 18, 0, 0, 0, 0, 0, 0, 0, 0,
      0,
    ],
    days: [0, 52, 0, 49, 0, 41, 0],
  },
  Swansea: {
    slots: 168,
    leadDays: 29,
    bestDays: "Tuesday, Thursday, Friday",
    bestHours: "9am, 12pm, 3pm",
    hours: [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 76, 0, 0, 54, 0, 0, 38, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
    days: [0, 0, 68, 0, 55, 45, 0],
  },
  "Birmingham (Garretts Green)": {
    slots: 230,
    leadDays: 45,
    bestDays: "Monday, Tuesday, Thursday",
    bestHours: "8am, 9am, 11am",
    hours: [
      0, 0, 0, 0, 0, 0, 0, 0, 81, 95, 14, 40, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0,
    ],
    days: [0, 74, 89, 0, 67, 0, 0],
  },
  "Isleworth (Fleming Way)": {
    slots: 184,
    leadDays: 38,
    bestDays: "Wednesday, Friday, Saturday",
    bestHours: "9am, 10am, 1pm",
    hours: [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 66, 79, 0, 0, 39, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
    days: [0, 0, 0, 71, 0, 83, 30],
  },
  "Edinburgh (Musselburgh)": {
    slots: 151,
    leadDays: 31,
    bestDays: "Tuesday, Wednesday, Friday",
    bestHours: "10am, 11am, 4pm",
    hours: [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 62, 58, 0, 0, 0, 0, 31, 0, 0, 0, 0, 0, 0, 0,
    ],
    days: [0, 0, 59, 48, 0, 44, 0],
  },
};

const FAQ_ITEMS = [
  {
    q: "How does my dedicated cloud browser session work?",
    a: "Once your payment receipt is verified by an administrator, a persistent UK-configured cloud browser container is assigned to your account. You can launch it directly from your dashboard on mobile or desktop.",
  },
  {
    q: "Is this an official government booking website?",
    a: "No. This portal is an independent demo and cloud browser management system. You remain in complete control of entering your details and completing actions inside your assigned browser session.",
  },
  {
    q: "How long does payment verification take?",
    a: "Payments submitted via JazzCash, EasyPaisa, or Bank Transfer are reviewed promptly. Make sure your Transaction ID (TID) matches your uploaded screenshot.",
  },
  {
    q: "Will my cloud browser session stay saved if I close the tab?",
    a: "Yes. Your assigned browser profile is persistent—reopening your unique session link reconnects you directly to your active session.",
  },
  {
    q: "Can I update my preferred test centre or date range later?",
    a: "Yes, you can update your driving licence number, preferred location, and start/end dates anytime before your payment is approved.",
  },
];

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function DashboardExtras() {
  const [selectedCentre, setSelectedCentre] = useState("Bedford");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const currentStats = CENTRE_DATA[selectedCentre];

  const getBlockStyle = (val) => {
    if (val >= 50) return "bg-[#28c78d] text-[#06140f] font-bold";
    if (val > 0)
      return "bg-[#122921] text-white border border-[#214538] font-semibold";
    return "bg-[#0b1612] text-transparent border border-[#142620]";
  };

  return (
    <div className="space-y-8 pt-2">
      {/* Interactive Slot Trends Section (Like Screenshot 314) */}
      <section className="space-y-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#28c78d]">
            Our Data
          </span>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-white mt-1">
            When slots have opened up.
          </h2>
          <p className="text-xs sm:text-sm text-[#8ea39b] mt-1 max-w-2xl">
            Historical slot pattern insights by time of day and day of week
            across key centres.
          </p>
        </div>

        {/* Centre Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {Object.keys(CENTRE_DATA).map((centre) => {
            const isSelected = selectedCentre === centre;
            return (
              <button
                key={centre}
                type="button"
                onClick={() => setSelectedCentre(centre)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-[#28c78d] text-[#06140f] shadow-sm shadow-[#28c78d]/30"
                    : "bg-[#0d1915] text-[#9fb3ab] border border-[#1c352d] hover:border-[#28c78d]/40 hover:text-white"
                }`}
              >
                {centre}
              </button>
            );
          })}
        </div>

        {/* Heatmap Card */}
        <div
          key={selectedCentre}
          className="rounded-2xl bg-[#0d1915] border border-[#1b322a] p-4 sm:p-5 space-y-4 animate-enter"
        >
          <div>
            <h3 className="font-editorial text-lg font-bold text-white">
              {selectedCentre}
            </h3>
            <p className="text-xs text-[#8ea39b] mt-0.5">
              <strong className="text-white">
                {currentStats.slots} slots recorded
              </strong>{" "}
              · usually about{" "}
              <strong className="text-white">
                {currentStats.leadDays} days
              </strong>{" "}
              ahead · seen most on{" "}
              <strong className="text-white">{currentStats.bestDays}</strong>{" "}
              around{" "}
              <strong className="text-white">{currentStats.bestHours}</strong>
            </p>
          </div>

          {/* By Time of Day */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#738a81] mb-2">
              By Time of Day
            </p>
            <div className="grid grid-cols-12 sm:grid-cols-24 gap-1">
              {currentStats.hours.map((count, idx) => (
                <div
                  key={idx}
                  title={`${idx}:00 — ${count} slots`}
                  className={`h-7 rounded-md flex items-center justify-center text-[10px] transition-all duration-300 ${getBlockStyle(
                    count,
                  )}`}
                >
                  {count > 0 ? count : ""}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[10px] text-[#688077] mt-1">
              <span>12am</span>
              <span>6am</span>
              <span>12pm</span>
              <span>6pm</span>
              <span>9pm</span>
            </div>
          </div>

          {/* By Day of Week */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#738a81] mb-2">
              By Day of Week
            </p>
            <div className="grid grid-cols-7 gap-2">
              {currentStats.days.map((count, idx) => (
                <div key={DAY_LABELS[idx]} className="text-center">
                  <div
                    className={`h-8 rounded-lg flex items-center justify-center text-xs transition-all duration-300 ${getBlockStyle(
                      count,
                    )}`}
                  >
                    {count > 0 ? count : ""}
                  </div>
                  <span className="text-[10px] text-[#738a81] mt-1 block">
                    {DAY_LABELS[idx]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section (Like Screenshot 316) */}
      <section className="max-w-3xl mx-auto pt-2 pb-4">
        <div className="text-center mb-5">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#28c78d]">
            FAQ
          </span>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-white mt-1">
            Questions, answered.
          </h2>
        </div>

        <div className="divide-y divide-[#172b24] border-y border-[#172b24]">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div key={item.q} className="py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-editorial text-sm sm:text-base font-semibold text-white group-hover:text-[#28c78d] transition-colors">
                    {item.q}
                  </span>
                  <span
                    className={`text-lg font-light text-[#28c78d] transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-2 text-xs text-[#8ea39b] leading-relaxed pr-6 animate-enter">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
