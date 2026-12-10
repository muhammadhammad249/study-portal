"use client";

import { useEffect, useRef, useState, useCallback } from "react";

export default function Modal({
  isOpen,
  onClose,
  onBack,
  showBack = false,
  title,
  headerExtra,
  confirmOnClose = false,
  children,
}) {
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);
  const [showDiscardConfirm, setShowDiscardConfirm] = useState(false);

  const confirmOnCloseRef = useRef(confirmOnClose);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    confirmOnCloseRef.current = confirmOnClose;
    onCloseRef.current = onClose;
  }, [confirmOnClose, onClose]);

  const attemptClose = useCallback(() => {
    if (confirmOnCloseRef.current) {
      setShowDiscardConfirm(true);
    } else {
      onCloseRef.current();
    }
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus the modal container on open
    const focusTimer = setTimeout(() => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = dialog.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length > 0) {
        focusable[0].focus();
      } else {
        dialog.focus();
      }
    }, 20);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        attemptClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previousFocusRef.current && previousFocusRef.current.focus) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, attemptClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          attemptClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        className="w-full sm:max-w-[480px] max-h-[92dvh] flex flex-col rounded-t-[20px] sm:rounded-[20px] bg-[#FCFBF8] border border-[#E5E1D8] shadow-2xl overflow-hidden animate-modal-pop focus:outline-none"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#ECE8DF] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            {showBack && onBack && (
              <button
                type="button"
                onClick={onBack}
                aria-label="Go back"
                className="w-8 h-8 rounded-full bg-[#F2EFE8] hover:bg-[#E7E3D9] text-[#181A18] flex items-center justify-center transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14573F]"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
            )}
            <div className="min-w-0">
              {headerExtra && <div className="mb-1">{headerExtra}</div>}
              <h2
                id="modal-title"
                className="font-display text-lg font-semibold text-[#181A18] truncate"
              >
                {title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={attemptClose}
            aria-label="Close dialog"
            className="w-8 h-8 rounded-full bg-[#F2EFE8] hover:bg-[#E7E3D9] text-[#4B504B] hover:text-[#181A18] flex items-center justify-center transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14573F]"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Confirm discard banner when user has entered data */}
        {showDiscardConfirm && (
          <div className="px-5 py-3 bg-[#FFF8DC] border-b border-[#F3DF9B] flex items-center justify-between gap-3 shrink-0">
            <p className="text-xs font-medium text-[#7C4D00]">
              Discard your current changes?
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowDiscardConfirm(false)}
                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-[#E5D7A4] text-[#181A18] hover:bg-[#F7F5F0] cursor-pointer"
              >
                Keep editing
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowDiscardConfirm(false);
                  onClose();
                }}
                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#8A5300] text-white hover:bg-[#704300] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Scrollable Body */}
        <div className="p-5 overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}
