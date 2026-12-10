"use client";

import { useState } from "react";

// TODO: Set to true and fill in real company details before production launch.
const SHOW_COMPANY_DETAILS = false;
const SUPPORT_EMAIL = "support@studyportal.uk"; // TODO: Replace with production support email
const COMPANY_NAME = "[Company name]";
const COMPANY_NUMBER = "[Company number]";
const REGISTERED_OFFICE = [
  "[Registered address line 1]",
  "[City, Postcode]",
  "[Country]",
];

const HTML_TAG_REGEX = /<[^>]*>/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactClient() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isRateLimited, setIsRateLimited] = useState(false);

  const validateClient = () => {
    const errors = {};
    const fName = firstName.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (fName.length < 1 || fName.length > 60) {
      errors.firstName = "First name must be between 1 and 60 characters.";
    } else if (HTML_TAG_REGEX.test(fName)) {
      errors.firstName = "HTML tags are not allowed.";
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address.";
    } else if (HTML_TAG_REGEX.test(trimmedEmail)) {
      errors.email = "HTML tags are not allowed.";
    }

    if (trimmedMsg.length < 10 || trimmedMsg.length > 5000) {
      errors.message = "Message must be between 10 and 5,000 characters.";
    } else if (HTML_TAG_REGEX.test(trimmedMsg)) {
      errors.message = "HTML tags are not allowed.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!validateClient()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: firstName.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
        }),
      });

      const data = await res.json();

      if (res.status === 429) {
        setIsRateLimited(true);
        setSubmitError(
          data.error ||
            "You've already sent a message recently. Please try again later."
        );
        return;
      }

      if (!res.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        } else {
          setSubmitError(
            "Something went wrong. Please try again or email us directly."
          );
        }
        return;
      }

      setIsSuccess(true);
      setIsRateLimited(true);
      setFirstName("");
      setEmail("");
      setMessage("");
      setFieldErrors({});
    } catch {
      setSubmitError(
        "Something went wrong. Please try again or email us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-[var(--bg-page)]">
      <div className="max-w-[1050px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Heading Block (order-1 on mobile & desktop left top) */}
          <div className="order-1 lg:col-span-5 space-y-4 animate-enter">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
              CONTACT
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-tight text-[var(--text-main)]">
              Get in{" "}
              <em className="italic text-[var(--accent)]">touch.</em>
            </h1>
            <p className="text-base text-[var(--text-muted)] leading-relaxed">
              Tell us what you need help with and we&apos;ll reply by email.
            </p>
            <div className="pt-2 border-b border-[var(--border-soft)]" />
          </div>

          {/* Form Card (order-2 on mobile, right column spanning rows on desktop) */}
          <div className="order-2 lg:col-span-7 lg:row-span-2 animate-enter-1">
            <div className="rounded-[16px] bg-[var(--bg-card)] border border-[var(--border-soft)] p-6 sm:p-7 shadow-[0_6px_24px_-8px_rgba(20,32,26,0.08)]">
              {isSuccess ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-8 text-center space-y-4"
                >
                  <div className="w-12 h-12 rounded-full bg-[var(--accent-tint)] text-[var(--accent)] flex items-center justify-center mx-auto">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[var(--text-main)]">
                    Message sent
                  </h2>
                  <p className="text-sm text-[var(--text-muted)] max-w-sm mx-auto leading-relaxed">
                    Thanks — we&apos;ll reply by email as soon as we can.
                  </p>
                  <button
                    type="button"
                    disabled={isRateLimited}
                    onClick={() => {
                      if (!isRateLimited) setIsSuccess(false);
                    }}
                    className="text-xs font-semibold text-[var(--accent)] underline disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div>
                    <h2 className="font-display text-[22px] font-bold text-[var(--text-main)]">
                      Send us a message
                    </h2>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">
                      All fields are required.
                    </p>
                  </div>

                  {/* Dismissible Error Banner */}
                  {submitError && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="p-3.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 flex items-start justify-between gap-3 text-xs text-rose-700 dark:text-rose-200"
                    >
                      <span>{submitError}</span>
                      <button
                        type="button"
                        onClick={() => setSubmitError("")}
                        aria-label="Dismiss error"
                        className="font-bold hover:opacity-75 cursor-pointer shrink-0"
                      >
                        ×
                      </button>
                    </div>
                  )}

                  {/* Honeypot field */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  {/* First name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-first-name"
                        className="block text-xs font-semibold text-[var(--text-main)] mb-1.5"
                      >
                        First name
                      </label>
                      <input
                        id="contact-first-name"
                        type="text"
                        autoComplete="given-name"
                        required
                        value={firstName}
                        onChange={(e) => {
                          setFirstName(e.target.value);
                          setFieldErrors((prev) => ({
                            ...prev,
                            firstName: "",
                          }));
                        }}
                        placeholder="Your first name"
                        aria-invalid={Boolean(fieldErrors.firstName)}
                        aria-describedby={
                          fieldErrors.firstName
                            ? "contact-first-name-error"
                            : undefined
                        }
                        className="w-full h-11 px-3.5 rounded-[8px] bg-[#F3F1EC] dark:bg-[var(--bg-alt)] border border-[var(--border-soft)] text-[14px] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 transition-colors"
                      />
                      {fieldErrors.firstName && (
                        <p
                          id="contact-first-name-error"
                          className="mt-1 text-xs text-rose-700 dark:text-rose-300"
                        >
                          {fieldErrors.firstName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[var(--text-main)] mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setFieldErrors((prev) => ({ ...prev, email: "" }));
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={
                          fieldErrors.email ? "contact-email-error" : undefined
                        }
                        className="w-full h-11 px-3.5 rounded-[8px] bg-[#F3F1EC] dark:bg-[var(--bg-alt)] border border-[var(--border-soft)] text-[14px] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 transition-colors"
                      />
                      {fieldErrors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1 text-xs text-rose-700 dark:text-rose-300"
                        >
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[var(--text-main)] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={6}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setFieldErrors((prev) => ({ ...prev, message: "" }));
                      }}
                      placeholder="How can we help?"
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={
                        fieldErrors.message
                          ? "contact-message-error contact-message-helper"
                          : "contact-message-helper"
                      }
                      className="w-full px-3.5 py-2.5 rounded-[8px] bg-[#F3F1EC] dark:bg-[var(--bg-alt)] border border-[var(--border-soft)] text-[14px] text-[var(--text-main)] placeholder:text-[var(--text-muted)] resize-y focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 transition-colors"
                    />
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <p
                        id="contact-message-helper"
                        className="text-[11px] text-[var(--text-muted)]"
                      >
                        Up to 5,000 characters. One message per hour per
                        connection.
                      </p>
                      {message.length > 4000 && (
                        <span className="text-[11px] font-semibold text-[var(--accent)] shrink-0">
                          {message.length} / 5,000
                        </span>
                      )}
                    </div>
                    {fieldErrors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1 text-xs text-rose-700 dark:text-rose-300"
                      >
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 px-5 rounded-[10px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                        <span>Sending…</span>
                      </>
                    ) : (
                      <>
                        <svg
                          className="w-4 h-4 shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                          />
                        </svg>
                        <span>Send message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Info List (order-3 on mobile below form, left column bottom on desktop) */}
          <div className="order-3 lg:col-span-5 space-y-5 animate-enter-2">
            {/* Email */}
            <div className="flex items-start gap-3.5">
              <svg
                className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <div>
                <p className="text-xs text-[var(--text-muted)]">Email</p>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-sm font-medium text-[var(--text-main)] hover:text-[var(--accent)] transition-colors"
                >
                  {SUPPORT_EMAIL}
                </a>
              </div>
            </div>

            {/* Company & Registered office (hidden when only placeholders exist) */}
            {SHOW_COMPANY_DETAILS && (
              <>
                <div className="flex items-start gap-3.5">
                  <svg
                    className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                  <div>
                    <p className="text-xs text-[var(--text-muted)]">Company</p>
                    <p className="text-sm font-medium text-[var(--text-main)]">
                      {COMPANY_NAME}
                    </p>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">
                      Registered in England and Wales. Company number{" "}
                      {COMPANY_NUMBER}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <svg
                    className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                  <div>
                    <p className="text-xs text-[var(--text-muted)]">
                      Registered office
                    </p>
                    <div className="text-sm font-medium text-[var(--text-main)] leading-snug">
                      {REGISTERED_OFFICE.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Please note */}
            <div className="flex items-start gap-3.5">
              <svg
                className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <div>
                <p className="text-xs text-[var(--text-muted)]">Please note</p>
                <p className="text-sm font-medium text-[var(--text-main)] leading-relaxed">
                  Never send passwords or card details by email or through this
                  form.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
