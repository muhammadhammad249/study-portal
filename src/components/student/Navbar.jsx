"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Home", href: "/dashboard" },
  { label: "Cloud Browser", href: "/browser" },
  { label: "Guides & Blog", href: "/blog" },
  { label: "Help & Support", href: "/contact" },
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
          id="slotportal-cloud-grad"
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
        fill="url(#slotportal-cloud-grad)"
      />
      <path
        d="M27.5 5.5L28.4 7.6L30.5 8.5L28.4 9.4L27.5 11.5L26.6 9.4L24.5 8.5L26.6 7.6L27.5 5.5Z"
        fill="#14573F"
      />
      <circle cx="23.5" cy="18.5" r="1.4" fill="#FFFFFF" fillOpacity="0.9" />
    </svg>
  );
}

export default function Navbar({ user, hasActiveSession = false }) {
  const pathname = usePathname();
  const dropdownRef = useRef(null);
  const menuRef = useRef(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // Close menus on outside click, Escape key, or browser history navigation
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setProfileMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    const closeMenus = () => {
      setMobileMenuOpen(false);
      setProfileMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("popstate", closeMenus);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("popstate", closeMenus);
    };
  }, []);

  const isActiveRoute = (href) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const userInitial = user?.fullName
    ? user.fullName.charAt(0).toUpperCase()
    : "S";

  return (
    <div className="sticky top-3 z-40 px-3 sm:px-6 pt-1 pointer-events-none">
      <header
        ref={menuRef}
        className="pointer-events-auto max-w-5xl mx-auto relative"
      >
        <div className="flex items-center justify-between h-14 px-3.5 sm:px-4 rounded-full bg-[#FCFBF8]/95 backdrop-blur-md border border-[#E5E1D8] shadow-[0_4px_20px_-4px_rgba(20,87,63,0.08)]">
          {/* Left: Cloud logo icon */}
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14573F] rounded-full pr-2"
            aria-label="Study Portal Home"
          >
            <CloudSparkleLogo className="w-8 h-8 transition-transform duration-200 group-hover:scale-105" />
            <span className="font-display font-semibold text-base tracking-tight text-[#181A18]">
              Study Portal
            </span>
          </Link>

          {/* Right: Browser pill + Green avatar + Hamburger */}
          <div className="flex items-center gap-2">
            <Link
              href="/browser"
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors duration-200 ${
                isActiveRoute("/browser")
                  ? "bg-[#14573F] text-white border-[#14573F]"
                  : "bg-[#E6EFE9] text-[#14573F] border-[#C9DED1] hover:bg-[#D8E7DE]"
              }`}
            >
              {hasActiveSession && (
                <span
                  className="w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-emerald-500/25"
                  aria-label="Active browser session"
                />
              )}
              <span>Browser</span>
            </Link>

            {/* Round Green Avatar Button */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => {
                  setProfileMenuOpen((prev) => !prev);
                  setMobileMenuOpen(false);
                }}
                aria-label="Account menu"
                aria-expanded={profileMenuOpen}
                className="w-9 h-9 rounded-full bg-[#14573F] hover:bg-[#0F4532] text-white font-semibold text-sm flex items-center justify-center transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14573F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCFBF8]"
              >
                {userInitial}
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 top-full mt-2.5 w-60 rounded-2xl bg-[#FCFBF8] border border-[#E5E1D8] shadow-xl overflow-hidden z-50 animate-modal-pop">
                  <div className="px-4 py-3 border-b border-[#ECE8DF] bg-[#F7F5F0]/60">
                    <p className="text-xs font-semibold text-[#181A18] truncate">
                      {user?.fullName || "Student"}
                    </p>
                    <p className="text-[11px] text-[#5C615C] truncate mt-0.5">
                      {user?.email || "student@studentcloud.uk"}
                    </p>
                  </div>
                  <div className="p-1.5 space-y-0.5">
                    {NAV_ITEMS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setProfileMenuOpen(false)}
                        className={`block px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                          isActiveRoute(item.href)
                            ? "bg-[#E6EFE9] text-[#14573F] font-semibold"
                            : "text-[#3A3E3A] hover:bg-[#F1EFE9]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen((prev) => !prev);
                setProfileMenuOpen(false);
              }}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="w-9 h-9 rounded-full bg-[#F2EFE8] hover:bg-[#E7E3D9] border border-[#E5E1D8] text-[#181A18] flex items-center justify-center transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14573F]"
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
        </div>

        {/* Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Main navigation"
            className="mt-2 p-2.5 rounded-2xl bg-[#FCFBF8] border border-[#E5E1D8] shadow-xl space-y-1 animate-modal-pop"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActiveRoute(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#E6EFE9] text-[#14573F] font-semibold"
                      : "text-[#3A3E3A] hover:bg-[#F2EFE8]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.href === "/browser" && hasActiveSession && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#14573F]">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      Active
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        )}
      </header>
    </div>
  );
}
