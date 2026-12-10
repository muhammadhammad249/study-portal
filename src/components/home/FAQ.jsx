"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    q: "What is Study Portal?",
    a: "Study Portal provides an AI-powered cloud browser and slot alert system that helps you monitor your chosen driving test centres and jump straight into your booking session when an opening appears.",
  },
  {
    q: "What is AI slot prediction?",
    a: "Our AI analyses historical slot release patterns to estimate when appointments are likely to open at your selected centres and sends you an alert so you can check and book. Predictions are estimates, not guarantees.",
  },
  {
    q: "Is it a third-party booking website?",
    a: "No. Study Portal does not replace the official booking site. It gives you a dedicated cloud browser session and alerts while you complete the booking yourself.",
  },
  {
    q: "Does Study Portal book the test for me?",
    a: "No. You stay in full control at all times — you enter your own details and complete the booking yourself inside your cloud browser.",
  },
  {
    q: "How much does Study Portal cost?",
    a: "It costs £0 to start with no subscription and no prepayment. You only pay the £50.00 service fee after a driving test booking is confirmed. The official DVSA test fee is paid separately.",
  },
  {
    q: "Will I definitely get a slot?",
    a: "No service can guarantee a test slot because availability depends on official cancellations and releases. If no booking is confirmed, you pay nothing.",
  },
  {
    q: "Can I change my centres or dates later?",
    a: "Yes. You can update your preferred test centres, date range, and alert phone numbers at any time.",
  },
  {
    q: "Is Study Portal an official government service?",
    a: "No. Study Portal is an independent service and is not affiliated with, endorsed by, or connected to the DVSA or any government agency.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-16 sm:py-20 bg-[var(--bg-alt)]">
      <div className="max-w-[700px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent)] mb-2">
            FAQ
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)]">
            Questions, answered.
          </h2>
        </div>

        <div className="divide-y divide-[var(--border-soft)] border-y border-[var(--border-soft)]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
                >
                  <span className="text-base font-semibold text-[var(--text-main)]">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-6 h-6 flex items-center justify-center text-xl font-light text-[var(--accent)] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100 pb-5"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
