export const metadata = {
  title: "About | Study Portal",
};

export default function AboutPage() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-4">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent)]">
        ABOUT
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)]">
        About Study Portal
      </h1>
      <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
        Study Portal provides an AI-powered cloud browser and slot alert
        service to help learners find and book driving test appointments. This
        is a placeholder page.
      </p>
    </section>
  );
}
