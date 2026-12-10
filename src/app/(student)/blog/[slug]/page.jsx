import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/blogPosts";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Blog — Study Portal" };
  }
  return {
    title: `${post.title} — Study Portal`,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="py-12 sm:py-16 bg-[var(--bg-page)]">
      <div className="max-w-[720px] mx-auto px-4 sm:px-6 space-y-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
        >
          ← Back to blog
        </Link>

        <header className="space-y-3 border-b border-[var(--border-soft)] pb-6">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent)]">
            {post.coverLabel}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-[var(--text-main)]">
            {post.title}
          </h1>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
            <time dateTime={post.isoDate}>{post.date}</time> · {post.readTime}
          </p>
        </header>

        <div className="space-y-4 text-base text-[var(--text-muted)] leading-relaxed">
          <p className="text-[var(--text-main)] font-medium">{post.excerpt}</p>
          <p>
            This is a placeholder article body for{" "}
            <strong className="text-[var(--text-main)]">{post.title}</strong>.
            Replace this text with your full guide covering practical rules,
            official steps, and helpful tips for learners preparing to book
            their UK driving test.
          </p>
          <p>
            Study Portal is an independent service, not affiliated with any
            government agency. You always enter your own details and complete
            your booking directly in your cloud browser.
          </p>
        </div>
      </div>
    </article>
  );
}
