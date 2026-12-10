const STEPS = [
  {
    number: "01",
    title: "Choose your centres and dates",
    description:
      "Enter your postcode and choose the test centres and dates that suit you. You can update your preferences at any time.",
    icon: (
      <svg
        className="w-5 h-5 text-[var(--accent)]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Receive AI prediction signals",
    description:
      "Our AI uses slot patterns to estimate when availability may appear at your chosen centres. Your cloud browser gives you access to your booking session.",
    icon: (
      <svg
        className="w-5 h-5 text-[var(--accent)]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
        />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Get alerted, then book it",
    description:
      "When a slot opens, or our AI predicts one will, you're alerted by SMS, phone call, email and push. Open your browser, enter your details and complete the booking yourself.",
    icon: (
      <svg
        className="w-5 h-5 text-[var(--accent)]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
        />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 sm:py-20 bg-[var(--bg-page)]">
      <div className="max-w-[1270px] mx-auto px-4 sm:px-6 space-y-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent)] mb-2">
            HOW IT WORKS
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)]">
            You choose. It works. You book.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="border-t-2 border-[var(--accent)] pt-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl font-semibold text-[var(--accent-tint-text)] opacity-55">
                  {step.number}
                </span>
                {step.icon}
              </div>
              <h3 className="font-display text-xl font-semibold text-[var(--text-main)]">
                {step.title}
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
