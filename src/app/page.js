import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import {
  getFallbackApplication,
  getFallbackSession,
} from "@/lib/fallbackStore";
import Application from "@/models/Application";
import Session from "@/models/Session";
import HomeClient from "@/components/home/HomeClient";

async function HomeContent() {
  const currentUser = await getCurrentUser();
  const db = await connectDB();

  let application = null;
  let session = null;

  if (db) {
    const [applicationDoc, sessionDoc] = await Promise.all([
      Application.findOne({ userId: currentUser.userId }).lean(),
      Session.findOne({ userId: currentUser.userId }).lean(),
    ]);

    application = applicationDoc
      ? JSON.parse(JSON.stringify(applicationDoc))
      : null;
    session = sessionDoc ? JSON.parse(JSON.stringify(sessionDoc)) : null;
  } else {
    application = getFallbackApplication(currentUser.userId);
    session = getFallbackSession(currentUser.userId);
  }

  return (
    <HomeClient
      user={currentUser}
      application={application}
      session={session}
    />
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[var(--bg-page)] flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-[var(--accent)]/25 border-t-[var(--accent)] animate-spin" />
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
