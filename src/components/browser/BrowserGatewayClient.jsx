"use client";

import { useState } from "react";
import Link from "next/link";
import CloudBrowserView from "@/components/browser/CloudBrowserView";
import Button from "@/components/ui/Button";

export default function BrowserGatewayClient({ application, session }) {
  const [alertsActive, setAlertsActive] = useState(session?.status === "ACTIVE");

  const centres =
    application?.centres?.length > 0
      ? application.centres
      : application?.preferredLocation
      ? [{ id: "saved", name: application.preferredLocation, postcode: "" }]
      : [];

  if (session?.status === "ACTIVE" || alertsActive) {
    return (
      <CloudBrowserView
        centres={centres}
        startDate={application?.startDate}
        endDate={application?.endDate}
        foundSlot={session?.foundSlot || null}
        alertsActive={alertsActive}
        onStopAlerts={() => setAlertsActive(false)}
      />
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <div className="rounded-[20px] bg-[#FCFBF8] border border-[#E5E1D8] p-6 sm:p-8 text-center shadow-sm">
        <div className="w-12 h-12 rounded-2xl bg-[#E6EFE9] text-[#14573F] flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
            />
          </svg>
        </div>
        <h1 className="font-display text-2xl font-semibold text-[#181A18] mb-2">
          No active cloud browser session
        </h1>
        <p className="text-sm text-[#5C615C] mb-6 leading-relaxed">
          Choose your UK test centres, date range, and alert numbers from the
          home page to launch your dedicated cloud browser for £0 upfront.
        </p>
        <Link href="/dashboard" className="block">
          <Button>Start for free →</Button>
        </Link>
      </div>
    </div>
  );
}
