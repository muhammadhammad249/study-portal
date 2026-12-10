"use client";

export default function Button({
  children,
  type = "button",
  variant = "primary",
  fullWidth = true,
  disabled = false,
  className = "",
  onClick,
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 h-[52px] px-5 rounded-[12px] text-[15px] font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14573F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCFBF8]";

  const variants = {
    primary:
      "bg-[#14573F] hover:bg-[#0F4532] text-white shadow-[0_3px_0_0_#0B3626] active:translate-y-[1px] active:shadow-[0_2px_0_0_#0B3626] disabled:bg-[#95B6A8] disabled:text-white/95 disabled:shadow-none disabled:cursor-not-allowed disabled:active:translate-y-0 cursor-pointer",
    secondary:
      "bg-[#E6EFE9] hover:bg-[#D6E6DC] text-[#14573F] border border-[#C6DDD0] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
    outline:
      "bg-white hover:bg-[#F7F5F0] text-[#181A18] border border-[#DDD8CE] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant] || variants.primary} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
