const STRIP_ITEMS = [
  {
    title: "Fast, stable cloud browser",
    description:
      "Your own browser runs in the cloud, ready whenever a slot appears.",
  },
  {
    title: "AI slot prediction",
    description: "Our AI learns when slots tend to open and alerts you.",
  },
  {
    title: "No booking, no charge",
    description: "You're charged only when a booking is confirmed.",
  },
];

export default function FeatureStrip() {
  return (
    <section
      aria-label="Key benefits"
      className="border-y border-[var(--border-soft)] bg-[var(--bg-card)]"
    >
      <div className="max-w-[1270px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border-soft)]">
          {STRIP_ITEMS.map((item) => (
            <div key={item.title} className="py-6 md:px-8 first:md:pl-0 last:md:pr-0">
              <h2 className="font-display text-base font-semibold text-[var(--text-main)]">
                {item.title}
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
