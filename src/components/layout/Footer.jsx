import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Browser", href: "/browser" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#0F1F19] text-[#E6ECE8] overflow-hidden border-t border-white/10">
      <div className="relative z-10 max-w-[1270px] mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 pb-14">
          {/* Left */}
          <div className="max-w-md space-y-2.5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold leading-snug text-white">
              A browser built for one thing: booking your driving test.
            </h2>
            <p className="text-xs text-[#9AB0A5] leading-relaxed">
              Study Portal is an independent service, not affiliated with any
              government agency.
            </p>
          </div>

          {/* Right: Inline links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#C5D4CC] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom-left copyright + placeholders */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#8AA095]">
          <div>
            <p>© 2026 [Company Name Placeholder]. All rights reserved.</p>
            <p className="mt-1 text-[11px] text-[#6F857A]">
              [Company Registration Placeholder] · [Registered Office Address
              Placeholder]
            </p>
          </div>
        </div>
      </div>

      {/* Huge faded watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none w-full text-center font-display font-semibold tracking-tight text-white/[0.04] leading-none text-[16vw] sm:text-[13vw] whitespace-nowrap -mb-4"
      >
        Study Portal
      </div>
    </footer>
  );
}
