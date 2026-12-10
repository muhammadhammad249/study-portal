import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import {
  getFallbackApplication,
  getFallbackSessionByToken,
} from "@/lib/fallbackStore";
import Session from "@/models/Session";
import Application from "@/models/Application";
import CloudBrowserWorkspace from "@/app/(student)/browser/page";

async function CloudSessionContent({ params }) {
  const { uniqueToken } = await params;
  const currentUser = await getCurrentUser();

  if (!uniqueToken) {
    redirect("/browser");
  }

  const db = await connectDB();

  let session = null;
  let application = null;

  if (db) {
    const sessionDoc = await Session.findOne({ uniqueToken }).lean();

    if (!sessionDoc) {
      redirect("/browser");
    }

    session = JSON.parse(JSON.stringify(sessionDoc));

    // Verify session belongs to logged-in student (or ADMIN)
    if (
      String(session.userId) !== String(currentUser.userId) &&
      currentUser.role !== "ADMIN"
    ) {
      redirect("/browser");
    }

    if (session.status !== "ACTIVE") {
      redirect("/browser");
    }

    const applicationDoc = await Application.findOne({
      userId: session.userId,
    }).lean();
    application = applicationDoc
      ? JSON.parse(JSON.stringify(applicationDoc))
      : null;
  } else {
    session = getFallbackSessionByToken(uniqueToken);
    if (!session || session.status !== "ACTIVE") {
      redirect("/browser");
    }
    application = getFallbackApplication(session.userId);
  }

  const resolvedStreamUrl =
    session.streamUrl ||
    session.browserUrl ||
    process.env.NEXT_PUBLIC_CLOUD_BROWSER_URL ||
    "";

  return (
    <CloudBrowserWorkspace
      session={{
        id: session._id,
        uniqueToken: session.uniqueToken,
        sessionLabel: session.sessionLabel || "UK Browser Instance",
        status: session.status,
        streamUrl: resolvedStreamUrl,
      }}
      application={
        application
          ? {
              licenceNumber: application.licenceNumber,
              preferredLocation: application.preferredLocation,
              startDate: application.startDate,
              endDate: application.endDate,
            }
          : null
      }
      user={{
        fullName: currentUser.fullName,
      }}
    />
  );
}

function SessionLoadingSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="h-[calc(100vh-6.25rem)] min-h-[560px] rounded-3xl bg-[#111116] border border-white/10 flex flex-col items-center justify-center gap-3">
        <div className="w-9 h-9 rounded-full border-2 border-violet-500/30 border-t-violet-500 animate-spin" />
        <p className="text-xs font-medium text-zinc-300">
          Verifying secure session token...
        </p>
      </div>
    </div>
  );
}

export default function CloudSessionPage({ params }) {
  return (
    <Suspense fallback={<SessionLoadingSkeleton />}>
      <CloudSessionContent params={params} />
    </Suspense>
  );
}