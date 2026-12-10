export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-12 bg-[#09090B] text-zinc-100 relative overflow-hidden">
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[520px] h-[520px] bg-violet-600/[0.12] rounded-full blur-[130px]" />
        <div className="absolute -bottom-32 right-1/4 w-[440px] h-[440px] bg-rose-500/[0.07] rounded-full blur-[130px]" />
      </div>

      {/* Left Editorial Branding Panel (Desktop) */}
      <div className="hidden lg:flex lg:col-span-5 bg-[#0D0D12] border-r border-white/[0.08] flex-col justify-between p-12 relative overflow-hidden">
        {/* Subtle Architectural Grid Overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Top Logo & Editorial Copy */}
        <div className="relative z-10 animate-enter">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-violet-600 to-rose-500 flex items-center justify-center shadow-lg shadow-violet-600/30">
              <svg
                className="w-5 h-5 text-white"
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
            <span className="text-lg font-bold tracking-tight text-white">
              StudentCloud
            </span>
          </div>

          <div className="mt-12">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-xs font-medium text-violet-300">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
              Private Access Workspace
            </span>

            <h1 className="font-display mt-5 text-3xl xl:text-4xl font-bold tracking-tight leading-[1.15] text-white">
              Built for{" "}
              <span className="italic text-violet-400">dedicated cloud</span>{" "}
              booking sessions.
            </h1>

            <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
              Manage your test centre preferences, verify payment receipts, and
              launch your isolated UK cloud browser from any device.
            </p>
          </div>

          {/* 01 - 03 Onboarding Preview Card */}
          <div className="mt-10 rounded-2xl bg-[#09090B]/90 border border-white/[0.08] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                How Access Works
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/10 text-rose-300 border border-rose-500/20">
                UK VPS Ready
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="font-display text-sm font-bold text-violet-400 mt-0.5">
                  01
                </span>
                <div>
                  <h3 className="text-xs font-semibold text-white">
                    Configure Preferences
                  </h3>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    Select your preferred UK test centres and custom date range.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="font-display text-sm font-bold text-violet-400 mt-0.5">
                  02
                </span>
                <div>
                  <h3 className="text-xs font-semibold text-white">
                    Fast Payment Verification
                  </h3>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    Submit your receipt proof for instant administrator review.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="font-display text-sm font-bold text-rose-400 mt-0.5">
                  03
                </span>
                <div>
                  <h3 className="text-xs font-semibold text-white">
                    Persistent Cloud Browser
                  </h3>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    Reconnect anytime via your unique token link with saved
                    state.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Security Bar */}
        <div className="relative z-10 pt-6 border-t border-white/[0.08] flex items-center justify-between text-xs text-zinc-500">
          <span>Restricted Student Portal</span>
          <span className="flex items-center gap-1.5 text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Encrypted Session
          </span>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="relative z-10 lg:col-span-7 flex flex-col justify-center items-center px-4 py-10 sm:px-8">
        {/* Mobile Brand Header */}
        <div className="lg:hidden flex items-center gap-2.5 mb-6 animate-enter">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-violet-600 to-rose-500 flex items-center justify-center shadow-md shadow-violet-600/30">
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
          <span className="text-lg font-bold tracking-tight text-white">
            StudentCloud
          </span>
        </div>

        {/* Main Auth Card */}
        <div className="w-full max-w-md relative rounded-3xl bg-[#111116] border border-white/10 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] p-7 sm:p-9 animate-enter-1">
          {/* Top Subtle Violet Hairline */}
          <div className="absolute inset-x-12 -top-px h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent pointer-events-none" />
          {children}
        </div>
      </div>
    </div>
  );
}
