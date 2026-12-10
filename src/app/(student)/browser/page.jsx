import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import {
  getFallbackApplication,
  getFallbackPayment,
  getFallbackSession,
} from "@/lib/fallbackStore";
import Application from "@/models/Application";
import Payment from "@/models/Payment";
import Session from "@/models/Session";
import BrowserGatewayClient from "@/components/browser/BrowserGatewayClient";

async function BrowserGatewayContent() {
  const currentUser = await getCurrentUser();

  const db = await connectDB();

  let application = null;
  let payment = null;
  let session = null;

  if (db) {
    const [applicationDoc, paymentDoc, sessionDoc] = await Promise.all([
      Application.findOne({ userId: currentUser.userId }).lean(),
      Payment.findOne({ userId: currentUser.userId })
        .sort({ createdAt: -1 })
        .lean(),
      Session.findOne({ userId: currentUser.userId })
        .sort({ createdAt: -1 })
        .lean(),
    ]);

    application = applicationDoc
      ? JSON.parse(JSON.stringify(applicationDoc))
      : null;
    payment = paymentDoc ? JSON.parse(JSON.stringify(paymentDoc)) : null;
    session = sessionDoc ? JSON.parse(JSON.stringify(sessionDoc)) : null;
  } else {
    application = getFallbackApplication(currentUser.userId);
    payment = getFallbackPayment(currentUser.userId);
    session = getFallbackSession(currentUser.userId);
  }

  // If session is ACTIVE, launch the dedicated UK Cloud Browser immediately
  if (session?.status === "ACTIVE" && session?.uniqueToken) {
    redirect(`/session/${session.uniqueToken}`);
  }

  return (
    <BrowserGatewayClient
      user={{ fullName: currentUser.fullName }}
      application={application}
      payment={payment}
      session={session}
    />
  );
}

function BrowserGatewaySkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="h-[460px] rounded-3xl bg-[#111116] border border-white/10 animate-pulse" />
    </div>
  );
}

export default function BrowserEntryPage() {
  return (
    <Suspense fallback={<BrowserGatewaySkeleton />}>
      <BrowserGatewayContent />
    </Suspense>
  );
}
