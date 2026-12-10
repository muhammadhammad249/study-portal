"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Browser", href: "/browser", hasLiveDot: true },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function CloudSparkleLogo({ className = "w-8 h-8" }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="studyportal-cloud-grad"
          x1="4"
          y1="8"
          x2="32"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1D70B8" />
          <stop offset="55%" stopColor="#177867" />
          <stop offset="100%" stopColor="#14573F" />
        </linearGradient>
      </defs>
      <path
        d="M11.5 27.5H25.2C28.4 27.5 31 24.9 31 21.7C31 18.8 28.9 16.4 26.1 16C25.3 11.7 21.5 8.5 17 8.5C12 8.5 8 12.4 7.8 17.3C5.6 18 4 20 4 22.5C4 25.3 6.2 27.5 9 27.5H11.5Z"
        fill="url(#studyportal-cloud-grad)"
      />
      <path
        d="M27.5 5.5L28.4 7.6L30.5 8.5L28.4 9.4L27.5 11.5L26.6 9.4L24.5 8.5L26.6 7.6L27.5 5.5Z"
        fill="#14573F"
      />
      <circle cx="23.5" cy="18.5" r="1.4" fill="#FFFFFF" fillOpacity="0.9" />
    </svg>
  );
}

export default function Navbar({ hasActiveSession = true, onGetStarted }) {
  const pathname = usePathname();
  const menuRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    syncTheme();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const isActive = (href) => {
    if (href === "/") return pathname === "/" || pathname === "/dashboard";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="sticky top-4 z-40 px-3 sm:px-6 pointer-events-none">
      <header
        ref={menuRef}
        className="pointer-events-auto max-w-[1270px] mx-auto relative"
      >
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between h-14 px-4 sm:px-5 rounded-full bg-[var(--bg-nav)] backdrop-blur-md border border-[var(--border-soft)] shadow-[0_6px_24px_-6px_rgba(20,32,26,0.08)]"
        >
          {/* LEFT: Existing logo + site name in serif bold */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-full pr-1"
          >
            <CloudSparkleLogo className="w-8 h-8" />
            <span className="font-display font-bold text-lg tracking-tight text-[var(--text-main)]">
              Study Portal
            </span>
          </Link>

          {/* CENTER: Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded ${
                    active
                      ? "text-[var(--text-main)] font-semibold"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasLiveDot && hasActiveSession && (
                    <span
                      className="absolute -top-0.5 -right-2.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-[var(--bg-page)]"
                      aria-label="Live browser indicator"
                    />
                  )}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-[var(--accent)]"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* RIGHT: Desktop actions */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="w-9 h-9 rounded-full border border-[var(--border-soft)] bg-[var(--bg-card)] hover:bg-[var(--bg-alt)] text-[var(--text-main)] flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {isDark ? (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              ) : (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              )}
            </button>

            <Link
              href="/signin"
              className="px-2.5 py-1.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-full"
            >
              Sign in
            </Link>

            {onGetStarted ? (
              <button
                type="button"
                onClick={onGetStarted}
                className="px-4 py-2 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
              >
                Get started
              </button>
            ) : (
              <Link
                href="/?start=1"
                className="px-4 py-2 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
              >
                Get started
              </Link>
            )}
          </div>

          {/* MOBILE RIGHT: Get started + Hamburger */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            {onGetStarted ? (
              <button
                type="button"
                onClick={onGetStarted}
                className="px-3.5 py-1.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Get started
              </button>
            ) : (
              <Link
                href="/?start=1"
                className="px-3.5 py-1.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-semibold transition-colors"
              >
                Get started
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="w-9 h-9 rounded-full border border-[var(--border-soft)] bg-[var(--bg-card)] text-[var(--text-main)] flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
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
                    d="M4 7h16M4 12h16M4 17h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile Full-Width Dropdown Sheet */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 p-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-soft)] shadow-xl space-y-1 animate-modal-pop">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? "bg-[var(--accent-tint)] text-[var(--accent-tint-text)] font-semibold"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-alt)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasLiveDot && hasActiveSession && (
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  )}
                </Link>
              );
            })}

            <div className="my-2 border-t border-[var(--border-soft)]" />

            <div className="flex items-center justify-between px-3.5 py-2">
              <Link
                href="/signin"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-main)]"
              >
                Sign in
              </Link>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border-soft)] bg-[var(--bg-alt)] text-xs font-medium text-[var(--text-main)] cursor-pointer"
              >
                <span>{isDark ? "Dark mode" : "Light mode"}</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
