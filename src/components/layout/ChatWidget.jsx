"use client";

import { useState } from "react";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      sender: "bot",
      text: "Hi 👋 Looking for an earlier driving test? Try our AI-powered cloud browser — we'll help you get started.",
    },
  ]);
  const [isSending, setIsSending] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isSending) return;

    const userMsg = { id: `u_${Date.now()}`, sender: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsSending(true);

    try {
      // Hook to existing support endpoint if message is >= 15 chars, else quick local reply
      if (trimmed.length >= 15) {
        await fetch("/api/student/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            category: "GENERAL_INQUIRY",
            subject: "Live chat inquiry",
            message: trimmed,
          }),
        });
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `b_${Date.now()}`,
          sender: "bot",
          text: "Thanks for reaching out! Click 'Start for free' to choose your test centres and launch your cloud browser.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `b_${Date.now()}`,
          sender: "bot",
          text: "We received your message. You can also reach us anytime on the Contact page.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Study Portal Chat"
          className="w-[calc(100vw-2rem)] sm:w-[370px] h-[480px] rounded-2xl bg-[var(--bg-card)] border border-[var(--border-soft)] shadow-2xl flex flex-col overflow-hidden animate-modal-pop"
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-[#14573F] text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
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
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
                SP
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight">
                  Hi there 👋
                </p>
                <p className="text-[11px] text-emerald-100/80">
                  Study Portal Support
                </p>
              </div>
            </div>

            <button
              type="button"
              aria-label="Chat options"
              className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle cx="12" cy="5" r="1.7" />
                <circle cx="12" cy="12" r="1.7" />
                <circle cx="12" cy="19" r="1.7" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[var(--bg-page)]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-[#14573F] text-white rounded-br-sm"
                      : "bg-[var(--bg-card)] border border-[var(--border-soft)] text-[var(--text-main)] rounded-bl-sm shadow-xs"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSend}
            className="p-3 bg-[var(--bg-card)] border-t border-[var(--border-soft)] flex items-center gap-2 shrink-0"
          >
            <button
              type="button"
              aria-label="Emoji"
              onClick={() => setInput((prev) => `${prev} 👋`)}
              className="w-8 h-8 rounded-full hover:bg-[var(--bg-alt)] text-[var(--text-muted)] flex items-center justify-center cursor-pointer shrink-0"
            >
              <span aria-hidden="true">😊</span>
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter your message…"
              aria-label="Enter your message"
              className="flex-1 min-w-0 text-xs bg-transparent text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isSending}
              aria-label="Send message"
              className="w-8 h-8 rounded-full bg-[#14573F] hover:bg-[#0E412F] disabled:opacity-40 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.4"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h14M12 5l7 7-7 7"
                />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Launcher Row */}
      <div className="flex items-center gap-2.5">
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-full bg-[var(--bg-card)] border border-[var(--border-soft)] shadow-md text-xs font-semibold text-[var(--text-main)] hover:bg-[var(--bg-alt)] transition-colors cursor-pointer"
          >
            Chat with us 👋
          </button>
        )}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close chat widget" : "Open chat widget"}
          aria-expanded={isOpen}
          className="relative w-13 h-13 rounded-full bg-[#14573F] hover:bg-[#0E412F] text-white shadow-lg flex items-center justify-center transition-transform duration-200 hover:scale-105 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14573F] focus-visible:ring-offset-2"
        >
          {!isOpen && (
            <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-[var(--bg-page)]">
              1
            </span>
          )}
          {isOpen ? (
            <svg
              className="w-5 h-5"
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
          ) : (
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
              />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
