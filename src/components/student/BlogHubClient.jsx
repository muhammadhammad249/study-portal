"use client";

import Link from "next/link";
import { BLOG_POSTS } from "@/data/blogPosts";

export default function BlogHubClient() {
  return (
    <section className="py-12 sm:py-16 bg-[var(--bg-page)]">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 space-y-12">
        {/* Header Block */}
        <header className="max-w-[680px] space-y-3 animate-enter">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
            BLOG
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-tight text-[var(--text-main)]">
            Guides for booking your
            <br />
            <em className="italic text-[var(--accent)]">driving test.</em>
          </h1>
          <p className="text-base text-[var(--text-muted)] leading-relaxed max-w-[620px] pt-1">
            Plain-English help with the practical test booking rules, finding an
            earlier date, and what to do when booking goes wrong.
          </p>
        </header>

        {/* Article Grid: 3 -> 2 -> 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post, idx) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              style={{ animationDelay: `${Math.min(idx, 8) * 50}ms` }}
              className="group block rounded-[14px] bg-[var(--bg-card)] border border-[var(--border-soft)] shadow-[0_4px_18px_-6px_rgba(20,32,26,0.06)] overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_-10px_rgba(20,32,26,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 animate-enter"
            >
              <article className="h-full flex flex-col">
                {/* Cover (dark forest-green gradient) */}
                <div className="relative h-[165px] sm:h-[190px] p-5 bg-gradient-to-br from-[#14573F] via-[#104632] to-[#0B3022] text-white flex flex-col justify-between overflow-hidden shrink-0">
                  {/* Faint translucent circles */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-8 -right-8 w-36 h-36 rounded-full bg-white/[0.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 right-12 w-20 h-20 rounded-full bg-white/[0.05]"
                  />
                  {/* Faint rounded-rectangle outline decoration on the right */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-5 right-4 w-20 h-28 rounded-xl border border-white/15 rotate-6"
                  />

                  <p className="relative z-10 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-100/80">
                    STUDY PORTAL · BLOG
                  </p>

                  <p className="relative z-10 font-display text-2xl sm:text-[26px] font-semibold leading-tight text-white pr-12">
                    {post.coverLabel}
                  </p>

                  <p className="relative z-10 text-[11px] font-medium text-emerald-100/65">
                    studyportal.uk/blog
                  </p>
                </div>

                {/* Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                      <time dateTime={post.isoDate}>{post.date}</time> ·{" "}
                      {post.readTime}
                    </p>
                    <h2 className="font-display text-[22px] font-bold leading-snug text-[var(--text-main)] line-clamp-3 group-hover:text-[var(--accent)] transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <span className="inline-flex items-center text-sm font-semibold text-[var(--accent)] group-hover:translate-x-0.5 transition-transform">
                    Read article →
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
