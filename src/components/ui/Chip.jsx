"use client";

export default function Chip({ label, sublabel, onRemove, removeLabel }) {
  return (
    <span className="inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1.5 rounded-full bg-[#E6EFE9] border border-[#C5DDD0] text-[#14573F] text-xs font-semibold">
      <svg
        className="w-3.5 h-3.5 shrink-0 text-[#14573F]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
      <span>{label}</span>
      {sublabel && (
        <span className="text-[11px] font-medium text-[#14573F]/75">
          ({sublabel})
        </span>
      )}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={removeLabel || `Remove ${label}`}
          className="w-5 h-5 rounded-full hover:bg-[#14573F]/15 flex items-center justify-center text-[#14573F] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14573F]"
        >
          <svg
            className="w-3 h-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.4"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </span>
  );
}
