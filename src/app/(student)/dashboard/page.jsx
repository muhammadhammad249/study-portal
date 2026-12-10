import { getCurrentUser } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import {
  getFallbackApplication,
  getFallbackPayment,
  getFallbackSession,
} from '@/lib/fallbackStore';
import Application from '@/models/Application';
import Payment from '@/models/Payment';
import Session from '@/models/Session';
import StudentDashboardClient from '@/components/student/StudentDashboardClient';

export const instant = false;

export default async function StudentDashboardPage() {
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
      Session.findOne({ userId: currentUser.userId }).lean(),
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

  return (
    <StudentDashboardClient
      user={currentUser}
      application={application}
      payment={payment}
      session={session}
    />
  );
}