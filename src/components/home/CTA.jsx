"use client";

export default function CTA({ onStart }) {
  return (
    <section className="py-16 sm:py-20 bg-[var(--bg-page)]">
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center space-y-5">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)]">
          Ready to book your test?
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Cloud browser. AI alerts. You book.
        </p>
        <div className="pt-1 flex justify-center">
          <button
            type="button"
            onClick={onStart}
            className="w-full sm:w-auto min-w-[220px] h-[52px] px-7 rounded-[12px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[15px] font-semibold shadow-sm transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
          >
            Start for free →
          </button>
        </div>
      </div>
    </section>
  );
}
