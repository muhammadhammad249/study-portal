import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { upsertFallbackApplication } from "@/lib/fallbackStore";
import Application from "@/models/Application";

export async function POST(request) {
  try {
    const currentUser = await getCurrentUser();
    const body = await request.json();

    const centres = Array.isArray(body.centres) ? body.centres : [];
    const startDateStr = String(body.startDate || "").trim();
    const endDateStr = String(body.endDate || "").trim();
    const alertNumbers = Array.isArray(body.alertNumbers)
      ? body.alertNumbers.slice(0, 2)
      : [];
    const agreedTerms = Boolean(body.agreedTerms);

    if (centres.length === 0) {
      return NextResponse.json(
        { error: "Please select at least one UK test centre." },
        { status: 400 }
      );
    }

    if (!startDateStr || !endDateStr) {
      return NextResponse.json(
        { error: "Both From and To dates are required." },
        { status: 400 }
      );
    }

    const startDate = new Date(`${startDateStr}T00:00:00.000Z`);
    const endDate = new Date(`${endDateStr}T00:00:00.000Z`);

    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
      return NextResponse.json(
        { error: "Invalid date format provided." },
        { status: 400 }
      );
    }

    if (endDate < startDate) {
      return NextResponse.json(
        { error: "To date cannot be earlier than From date." },
        { status: 400 }
      );
    }

    const preferredLocation = centres.map((c) => c.name).join(", ");
    const db = await connectDB();

    const application = db
      ? await Application.findOneAndUpdate(
          { userId: currentUser.userId },
          {
            userId: currentUser.userId,
            preferredLocation,
            centres,
            alertNumbers,
            agreedTerms,
            startDate,
            endDate,
          },
          { upsert: true, new: true, runValidators: true }
        ).lean()
      : upsertFallbackApplication(currentUser.userId, {
          preferredLocation,
          centres,
          alertNumbers,
          agreedTerms,
          startDate,
          endDate,
        });

    return NextResponse.json(
      {
        success: true,
        application: JSON.parse(JSON.stringify(application)),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Booking preferences save error:", error);
    return NextResponse.json(
      { error: "Failed to save booking preferences." },
      { status: 500 }
    );
  }
}
