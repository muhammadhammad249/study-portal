"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const CATEGORIES = ["All", "Cloud Browser", "DVSA Tips", "Payment & Setup"];

const BLOG_POSTS = [
  {
    id: "persistent-uk-cloud-sessions",
    featured: true,
    category: "Cloud Browser",
    readTime: "4 min read",
    date: "Dec 2026",
    accent: "violet",
    title:
      "How Persistent UK Cloud Browser Sessions Prevent Timeouts & IP Blocks",
    excerpt:
      "Learn why booking portals flag standard VPNs and how an isolated UK residential browser container keeps your tabs, cookies, and session state active 24/7.",
    highlights: [
      "Dedicated UK residential routing without shared VPN blacklists",
      "Automatic tab & cookie persistence across mobile and desktop",
      "Zero local extensions or heavy software installations required",
    ],
    content: [
      "When searching for earlier UK practical driving test slots, repeated refreshes from non-UK IP addresses or commercial VPNs frequently trigger security blocks and session resets.",
      "Your StudentCloud container runs inside an isolated UK environment with a clean static endpoint. Because the browser instance stays alive on our cloud infrastructure, closing your laptop or switching to your phone never logs you out.",
      "Once your session is active, simply open the Browser tab from the top navigation bar to reconnect directly to your saved workspace in one click.",
    ],
  },
  {
    id: "dvsa-cancellation-window-strategy",
    featured: false,
    category: "DVSA Tips",
    readTime: "5 min read",
    date: "Dec 2026",
    accent: "rose",
    title: "Best Times of Day to Check for Earlier UK Test Cancellations",
    excerpt:
      "Understand how test centre cancellation patterns behave during weekday mornings and how to set an effective target date range.",
    highlights: [
      "Weekday mornings (8:00 AM – 11:00 AM UK time) show highest movement",
      "Keep a realistic 14 to 30-day flexibility window",
      "Keep your 16-character licence number copied for fast entry",
    ],
    content: [
      "Driving test cancellations happen continuously as learners reschedule their appointments, with noticeable spikes during UK morning hours and early afternoons.",
      "Setting a wider date window in Step 01 of your dashboard helps our team align your container setup with your target centre's availability pattern.",
      "Inside your active Cloud Browser toolbar, you can copy your Driving Licence Number and Preferred Centre with a single click whenever needed.",
    ],
  },
  {
    id: "fast-payment-verification-guide",
    featured: false,
    category: "Payment & Setup",
    readTime: "3 min read",
    date: "Dec 2026",
    accent: "amber",
    title: "Avoiding Delays: How to Submit a Valid Payment Receipt & TID",
    excerpt:
      "A quick checklist for JazzCash, EasyPaisa, and Raast transfers so your PKR 5,000 verification is approved without rejection.",
    highlights: [
      "Ensure the Transaction ID (TID) matches your screenshot digits",
      "Upload a clear, uncropped JPG or PNG receipt image",
      "Verify account title before confirming your transfer",
    ],
    content: [
      "Every payment submission is manually verified against incoming JazzCash, EasyPaisa, or Meezan Bank / Raast records to keep container provisioning secure.",
      "Most verification delays happen when the Transaction ID has a typo or the uploaded screenshot cuts off the date, amount (PKR 5,000), or reference number.",
      "Double-check the digits before submitting in Step 02. Once approved, your UK Cloud Browser unlocks automatically.",
    ],
  },
  {
    id: "mobile-vs-desktop-cloud-browser",
    featured: false,
    category: "Cloud Browser",
    readTime: "3 min read",
    date: "Nov 2026",
    accent: "emerald",
    title: "Using Your UK Cloud Browser Smoothly on Mobile & Desktop",
    excerpt:
      "Tips for fullscreen mode, clipboard copy-paste, and instant session reload when checking slots on the go.",
    highlights: [
      "Use the toolbar Fullscreen button for distraction-free mobile view",
      "Built-in Reload button refreshes stream without losing tabs",
      "Token-bound URL keeps your session private to your account",
    ],
    content: [
      "Your cloud browser streams directly inside Chrome, Safari, or Edge without needing any remote desktop app.",
      "On smaller phone screens, tap the Fullscreen button on the top-right of the browser toolbar to expand the viewport across your entire screen.",
      "If your mobile network switches from Wi-Fi to 4G/5G, click the Reload button on the toolbar to re-establish the stream instantly.",
    ],
  },
  {
    id: "preparing-licence-and-booking-ref",
    featured: false,
    category: "DVSA Tips",
    readTime: "4 min read",
    date: "Nov 2026",
    accent: "violet",
    title: "Documents & Details You Should Keep Ready Before Launching",
    excerpt:
      "Make sure your provisional licence number, theory pass certificate number, and existing booking reference are handy.",
    highlights: [
      "16-character UK provisional or full driving licence number",
      "Existing practical test booking reference number",
      "Confirmed instructor availability for your chosen dates",
    ],
    content: [
      "Before moving an existing practical test date, always confirm with your driving instructor that they are available during your chosen date window.",
      "Have your 16-character driving licence number and current booking reference saved in a note or copied from your workspace toolbar.",
      "Remember that official DVSA rules limit how many times a booking can be changed, so only confirm a new slot you are ready to attend.",
    ],
  },
  {
    id: "account-security-and-session-tokens",
    featured: false,
    category: "Payment & Setup",
    readTime: "3 min read",
    date: "Nov 2026",
    accent: "rose",
    title: "How Token-Bound Session Isolation Protects Your Student Account",
    excerpt:
      "Why every student receives a unique session token and why you should never share your private browser link.",
    highlights: [
      "Strict server-side ownership check on every session load",
      "Zero shared browser profiles or cross-student cookies",
      "Instant access revocation if suspicious activity occurs",
    ],
    content: [
      "Each active cloud container is mapped to a unique cryptographic session token linked exclusively to your authenticated student profile.",
      "Even if someone else obtains your session URL, our server blocks access unless they are logged into your verified student account.",
      "Always sign out when using a shared computer and contact support immediately if you need your session token rotated.",
    ],
  },
];

const ACCENT_STYLES = {
  violet: "bg-violet-500/15 text-violet-300 border-violet-500/25",
  rose: "bg-rose-500/15 text-rose-300 border-rose-500/25",
  amber: "bg-amber-500/15 text-amber-300 border-amber-500/25",
  emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
};

export default function BlogHubClient() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activePost, setActivePost] = useState(null);

  useEffect(() => {
    if (!activePost) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActivePost(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePost]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    const matchesQuery =
      !normalizedQuery ||
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.excerpt.toLowerCase().includes(normalizedQuery) ||
      post.category.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });

  const featuredPost =
    selectedCategory === "All" && !normalizedQuery
      ? filteredPosts.find((p) => p.featured)
      : null;

  const gridPosts = featuredPost
    ? filteredPosts.filter((p) => p.id !== featuredPost.id)
    : filteredPosts;

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* 1. Header + Search & Filter Controls */}
        <section className="rounded-3xl bg-[#111116] border border-white/10 p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] relative overflow-hidden animate-enter">
          <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 bg-rose-500/12 rounded-full blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-24 right-10 w-72 h-72 bg-violet-600/15 rounded-full blur-[110px]" />

          <div className="relative z-10 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div className="space-y-2 max-w-2xl">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-300 text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  <span>Guides &amp; Knowledge Base</span>
                </span>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                  UK cloud booking{" "}
                  <span className="italic text-violet-400">guides</span> &amp;
                  tips.
                </h1>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  Step-by-step walkthroughs on using your persistent UK browser
                  container, verifying payments quickly, and preparing for
                  earlier test dates.
                </p>
              </div>

              {/* Search Box */}
              <div className="w-full lg:w-80">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search guides, DVSA, payment..."
                    className="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-[#09090B] border border-white/10 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 transition"
                  />
                  <svg
                    className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/[0.08]">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-violet-600 text-white shadow-md shadow-violet-600/25"
                        : "bg-[#09090B] text-zinc-400 hover:text-white border border-white/10 hover:border-white/20"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. Featured Guide Banner */}
        {featuredPost && (
          <section className="rounded-3xl bg-[#111116] border border-violet-500/25 p-6 sm:p-8 shadow-xl animate-enter-1">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-violet-600 text-white">
                    Featured Guide
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${ACCENT_STYLES[featuredPost.accent]}`}
                  >
                    {featuredPost.category}
                  </span>
                  <span className="text-[11px] text-zinc-500">
                    {featuredPost.readTime} · {featuredPost.date}
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                  {featuredPost.title}
                </h2>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {featuredPost.excerpt}
                </p>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setActivePost(featuredPost)}
                    className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-md shadow-violet-600/25 transition cursor-pointer"
                  >
                    Read Full Guide →
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#09090B] border border-white/[0.08] p-5 space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Key Takeaways
                </p>
                <ul className="space-y-2.5">
                  {featuredPost.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs text-zinc-300"
                    >
                      <span className="text-violet-400 font-bold mt-0.5">
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* 3. Articles Grid or Empty State */}
        {gridPosts.length > 0 ? (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-enter-2">
            {gridPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => setActivePost(post)}
                className="group rounded-3xl bg-[#111116] border border-white/[0.09] hover:border-violet-500/35 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-lg cursor-pointer"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${ACCENT_STYLES[post.accent]}`}
                    >
                      {post.category}
                    </span>
                    <span className="text-[11px] text-zinc-500">
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-white group-hover:text-violet-300 transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs">
                  <span className="text-zinc-500">{post.date}</span>
                  <span className="font-semibold text-violet-400 group-hover:translate-x-0.5 transition-transform">
                    Read Article →
                  </span>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <div className="rounded-3xl bg-[#111116] border border-white/10 p-10 text-center space-y-3">
            <p className="font-display text-lg font-bold text-white">
              No matching guides found
            </p>
            <p className="text-xs text-zinc-400">
              Try clearing your search keyword or switching back to all
              categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* 4. Bottom Action Banner */}
        <section className="rounded-3xl bg-[#111116] border border-white/[0.09] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-bold text-white">
              Ready to launch your UK Cloud Browser?
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Check your setup status or reach out if you have any questions.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/browser"
              className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition"
            >
              Open Browser Gateway →
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-semibold text-zinc-300 hover:text-white transition"
            >
              Contact Support
            </Link>
          </div>
        </section>
      </div>

      {/* Interactive Article Reader Modal */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActivePost(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto no-scrollbar"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl my-auto rounded-3xl bg-[#111116] border border-white/15 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.95)] overflow-hidden animate-modal-pop"
          >
            <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${ACCENT_STYLES[activePost.accent]}`}
                >
                  {activePost.category}
                </span>
                <span className="text-xs text-zinc-400">
                  {activePost.readTime} · {activePost.date}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-zinc-400 hover:text-white flex items-center justify-center text-sm transition cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <h2 className="font-display text-2xl font-bold text-white leading-snug">
                {activePost.title}
              </h2>

              <div className="p-4 rounded-2xl bg-[#09090B] border border-white/[0.08] space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-400">
                  Quick Summary
                </p>
                <ul className="space-y-1.5">
                  {activePost.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-zinc-300"
                    >
                      <span className="text-violet-400 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3.5 text-sm text-zinc-300 leading-relaxed">
                {activePost.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/dashboard"
                  onClick={() => setActivePost(null)}
                  className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition"
                >
                  Go to Dashboard →
                </Link>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 text-xs font-semibold transition cursor-pointer"
                >
                  Close Guide
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
