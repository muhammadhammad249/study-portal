"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV_ITEMS = [
  {
    label: "Home",
    href: "/dashboard",
    dotColor: "bg-violet-400 shadow-[0_0_10px_#a78bfa]",
  },
  {
    label: "Browser",
    href: "/browser",
    dotColor: "bg-emerald-400 shadow-[0_0_10px_#34d399]",
  },
  {
    label: "Blog",
    href: "/blog",
    dotColor: "bg-rose-400 shadow-[0_0_10px_#fb7185]",
  },
  {
    label: "Contact",
    href: "/contact",
    dotColor: "bg-amber-400 shadow-[0_0_10px_#fbbf24]",
  },
];

export default function Navbar({ user }) {
  const pathname = usePathname();
  const router = useRouter();
  const dropdownRef = useRef(null);

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Subtle glass elevation when scrolling down
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
  }, [pathname]);

  // Close profile dropdown on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setProfileMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch {
      setIsLoggingOut(false);
    }
  };

  const isActiveRoute = (href) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const userInitial = user?.fullName
    ? user.fullName.charAt(0).toUpperCase()
    : "S";

  return (
    <div className="sticky top-3.5 z-40 px-4 sm:px-6 lg:px-8">
      <header
        className={`max-w-6xl mx-auto relative rounded-full backdrop-blur-2xl border transition-all duration-300 ${
          isScrolled
            ? "bg-[#09090B]/90 border-white/15 shadow-[0_18px_45px_-12px_rgba(0,0,0,0.9)]"
            : "bg-[#111116]/85 border-white/10 shadow-[0_12px_35px_-10px_rgba(0,0,0,0.7)]"
        }`}
      >
        {/* Top Violet Neon Hairline */}
        <div className="absolute inset-x-14 -top-px h-px bg-gradient-to-r from-transparent via-violet-400/75 to-transparent pointer-events-none" />

        <div className="px-4 sm:px-5 h-15 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/dashboard"
            className="flex items-center gap-3 group shrink-0"
          >
            <div className="relative w-9 h-9 rounded-full bg-gradient-to-tr from-violet-600 via-indigo-500 to-rose-500 flex items-center justify-center shadow-md shadow-violet-600/30 group-hover:scale-105 group-hover:shadow-violet-500/50 transition-all duration-300">
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-display text-base font-bold tracking-tight text-white">
                StudentCloud
              </span>
              <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold bg-violet-500/15 text-violet-300 border border-violet-500/25">
                UK
              </span>
            </div>
          </Link>

          {/* Center Navigation Pills (Desktop) */}
          <nav className="hidden md:flex items-center gap-1 bg-[#09090B]/80 p-1.5 rounded-full border border-white/[0.08]">
            {NAV_ITEMS.map((item) => {
              const active = isActiveRoute(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 flex items-center gap-2 ${
                    active
                      ? "bg-white/[0.1] text-white border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.05] border border-transparent"
                  }`}
                >
                  {active && (
                    <span className="relative flex h-2 w-2">
                      <span
                        className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${item.dotColor}`}
                      />
                      <span
                        className={`relative inline-flex rounded-full h-2 w-2 ${item.dotColor}`}
                      />
                    </span>
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Live Node Pill + User Profile Pill + Mobile Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Live UK Node Status Badge (Desktop) */}
            <Link
              href="/browser"
              className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/20 text-[11px] font-medium text-emerald-300 transition"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>UK-LON Ready</span>
            </Link>

            {/* User Profile Pill & Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setProfileMenuOpen((prev) => !prev)}
                aria-expanded={profileMenuOpen}
                aria-label="Account Menu"
                className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-all duration-200 cursor-pointer"
              >
                <div className="relative w-8 h-8 rounded-full p-0.5 bg-gradient-to-tr from-violet-600 via-fuchsia-500 to-rose-400 flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-[#09090B] flex items-center justify-center text-xs font-bold text-white">
                    {userInitial}
                  </div>
                  <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#09090B]" />
                </div>

                <span className="hidden sm:block text-xs font-semibold text-zinc-200 max-w-[110px] truncate">
                  {user?.fullName?.split(" ")[0] || "Student"}
                </span>

                <svg
                  className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${
                    profileMenuOpen ? "rotate-180 text-white" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {profileMenuOpen && (
                <div className="absolute right-0 top-full mt-2.5 w-64 rounded-2xl bg-[#111116]/98 backdrop-blur-2xl border border-white/12 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.95)] overflow-hidden z-50 animate-modal-pop">
                  {/* Account Header */}
                  <div className="px-4 py-3.5 border-b border-white/[0.08] bg-white/[0.02]">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-white truncate">
                        {user?.fullName || "Student"}
                      </p>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-violet-500/15 text-violet-300 border border-violet-500/25 shrink-0">
                        {user?.role || "Student"}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                      {user?.email}
                    </p>
                  </div>

                  {/* Menu Links */}
                  <div className="p-1.5 space-y-0.5">
                    <Link
                      href="/dashboard"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.07] transition"
                    >
                      <svg
                        className="w-4 h-4 text-violet-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                        />
                      </svg>
                      <span>Workspace Dashboard</span>
                    </Link>

                    <Link
                      href="/browser"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.07] transition"
                    >
                      <svg
                        className="w-4 h-4 text-emerald-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                        />
                      </svg>
                      <span>Cloud Browser</span>
                    </Link>

                    <Link
                      href="/blog"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.07] transition"
                    >
                      <svg
                        className="w-4 h-4 text-rose-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                        />
                      </svg>
                      <span>Guides &amp; Blog</span>
                    </Link>

                    <Link
                      href="/contact"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.07] transition"
                    >
                      <svg
                        className="w-4 h-4 text-amber-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                        />
                      </svg>
                      <span>Help &amp; Support</span>
                    </Link>
                  </div>

                  {/* Sign Out Button */}
                  <div className="p-1.5 border-t border-white/[0.08]">
                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition cursor-pointer"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                        />
                      </svg>
                      <span>
                        {isLoggingOut ? "Signing out..." : "Sign Out"}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="md:hidden w-9 h-9 rounded-full bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 text-white flex items-center justify-center transition cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Rounded Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute left-0 right-0 mt-2.5 p-3 rounded-3xl bg-[#111116]/98 backdrop-blur-2xl border border-white/12 shadow-2xl space-y-1.5 animate-modal-pop">
            {NAV_ITEMS.map((item) => {
              const active = isActiveRoute(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-2xl text-xs font-semibold transition-all duration-200 ${
                    active
                      ? "bg-white/[0.1] text-white border border-white/10"
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className={`w-2 h-2 rounded-full ${item.dotColor}`} />
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </header>
    </div>
  );
}
