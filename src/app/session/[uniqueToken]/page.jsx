import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import {
  getFallbackApplication,
  getFallbackSessionByToken,
} from "@/lib/fallbackStore";
import { buildSharePath, decodeSessionSnapshot } from "@/lib/sessionShare";
import Session from "@/models/Session";
import Application from "@/models/Application";
import Navbar from "@/components/student/Navbar";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/layout/ChatWidget";
import CloudBrowserView from "@/components/browser/CloudBrowserView";

async function CloudSessionContent({ params, searchParams }) {
  const { uniqueToken } = await params;
  const resolvedSearchParams = await searchParams;
  const snapshotParam =
    typeof resolvedSearchParams?.s === "string" ? resolvedSearchParams.s : "";

  if (!uniqueToken) {
    redirect("/browser");
  }

  const db = await connectDB();

  let session = null;
  let application = null;

  if (db) {
    const sessionDoc = await Session.findOne({ uniqueToken }).lean();
    if (sessionDoc) {
      session = JSON.parse(JSON.stringify(sessionDoc));
      const applicationDoc = await Application.findOne({
        userId: session.userId,
      }).lean();
      application = applicationDoc
        ? JSON.parse(JSON.stringify(applicationDoc))
        : null;
    }
  } else {
    session = getFallbackSessionByToken(uniqueToken);
    if (session) {
      application = getFallbackApplication(session.userId);
    }
  }

  // Fallback to URL snapshot if another browser or serverless instance opens the shared link
  const snapshot = snapshotParam ? decodeSessionSnapshot(snapshotParam) : null;

  if (!session && !snapshot) {
    redirect("/browser");
  }

  const centres =
    (session?.centres?.length > 0 ? session.centres : null) ||
    (application?.centres?.length > 0 ? application.centres : null) ||
    snapshot?.centres ||
    [];
  const startDate =
    session?.startDate || application?.startDate || snapshot?.startDate || "";
  const endDate =
    session?.endDate || application?.endDate || snapshot?.endDate || "";
  const foundSlot = session?.foundSlot || snapshot?.foundSlot || null;
  const alertsActive =
    (session?.status || snapshot?.status || "ACTIVE") === "ACTIVE";

  const sharePath = buildSharePath(uniqueToken, {
    centres,
    startDate,
    endDate,
    foundSlot,
    status: alertsActive ? "ACTIVE" : "PAUSED",
  });

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-main)]">
      <Navbar hasActiveSession={alertsActive} />
      <main className="flex-1">
        <CloudBrowserView
          centres={centres}
          startDate={startDate}
          endDate={endDate}
          foundSlot={foundSlot}
          uniqueToken={uniqueToken}
          sharePath={sharePath}
          alertsActive={alertsActive}
        />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

function SessionLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-[var(--bg-page)] flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-[var(--accent)]/25 border-t-[var(--accent)] animate-spin" />
    </div>
  );
}

export default function CloudSessionPage({ params, searchParams }) {
  return (
    <Suspense fallback={<SessionLoadingSkeleton />}>
      <CloudSessionContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
