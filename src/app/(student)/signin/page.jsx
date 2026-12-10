import Link from "next/link";

export const metadata = {
  title: "Sign in | Study Portal",
};

export default function SignInPlaceholderPage() {
  return (
    <section className="max-w-md mx-auto px-4 sm:px-6 py-16">
      <div className="rounded-[20px] bg-[var(--bg-card)] border border-[var(--border-soft)] p-6 sm:p-8 space-y-4 text-center">
        <h1 className="font-display text-2xl font-semibold text-[var(--text-main)]">
          Sign in to Study Portal
        </h1>
        <p className="text-sm text-[var(--text-muted)]">
          Account sign-in placeholder page. You can start configuring your
          centres directly from the Home page.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center w-full h-[48px] rounded-[12px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold transition-colors"
        >
          Back to Home →
        </Link>
      </div>
    </section>
  );
}
