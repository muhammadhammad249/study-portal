const REASONS = [
  {
    title: "Your own cloud browser",
    description:
      "Access your cloud browser from your phone, tablet or computer, and open your booking session when you receive an alert.",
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
    title: "AI slot prediction",
    description:
      "Our AI learns when slots tend to open and alerts you when it predicts one, so you can book it yourself.",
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
  {
    title: "Alerts that reach you",
    description:
      "SMS and a phone call to every number you add, so a prediction or an available slot doesn't go unseen.",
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
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
        />
      </svg>
    ),
  },
  {
    title: "You stay in control",
    description:
      "You enter your details and complete the booking yourself. Study Portal never books on your behalf.",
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
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
];

export default function WhyUs() {
  return (
    <section className="py-16 sm:py-20 bg-[var(--bg-alt)]">
      <div className="max-w-[1270px] mx-auto px-4 sm:px-6 space-y-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent)] mb-2">
            WHY STUDY PORTAL
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)]">
            Made for one job, done properly.
          </h2>
        </div>

        <div className="rounded-[20px] bg-[var(--bg-card)] border border-[var(--border-soft)] shadow-xs overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {REASONS.map((item, idx) => (
              <div
                key={item.title}
                className={`p-7 sm:p-9 space-y-3 border-[var(--border-soft)] ${
                  idx % 2 === 0 ? "md:border-r" : ""
                } ${idx < 2 ? "border-b" : idx === 2 ? "border-b md:border-b-0" : ""}`}
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-tint)] flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="font-display text-xl font-semibold text-[var(--text-main)]">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
