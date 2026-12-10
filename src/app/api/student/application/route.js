import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import {
  getFallbackPayment,
  upsertFallbackApplication,
} from "@/lib/fallbackStore";
import Application from "@/models/Application";
import Payment from "@/models/Payment";

export async function POST(request) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in again." },
        { status: 401 },
      );
    }

    const db = await connectDB();

    // Prevent editing preferences once payment is approved
    const approvedPayment = db
      ? await Payment.findOne({
          userId: currentUser.userId,
          status: "APPROVED",
        }).lean()
      : (() => {
          const p = getFallbackPayment(currentUser.userId);
          return p?.status === "APPROVED" ? p : null;
        })();

    if (approvedPayment) {
      return NextResponse.json(
        { error: "Booking preferences are locked after payment approval." },
        { status: 403 },
      );
    }

    const body = await request.json();
    const licenceNumber = String(body.licenceNumber || "")
      .trim()
      .toUpperCase();
    const preferredLocation = String(body.preferredLocation || "").trim();
    const startDateStr = String(body.startDate || "").trim();
    const endDateStr = String(body.endDate || "").trim();

    if (licenceNumber.length < 5 || licenceNumber.length > 25) {
      return NextResponse.json(
        {
          error:
            "Please enter a valid Driving Licence Number (5–25 characters).",
        },
        { status: 400 },
      );
    }

    if (preferredLocation.length < 2 || preferredLocation.length > 100) {
      return NextResponse.json(
        { error: "Please select or enter a valid UK test centre." },
        { status: 400 },
      );
    }

    if (!startDateStr || !endDateStr) {
      return NextResponse.json(
        { error: "Both From Date and To Date are required." },
        { status: 400 },
      );
    }

    const startDate = new Date(`${startDateStr}T00:00:00.000Z`);
    const endDate = new Date(`${endDateStr}T00:00:00.000Z`);

    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
      return NextResponse.json(
        { error: "Invalid date format provided." },
        { status: 400 },
      );
    }

    if (endDate < startDate) {
      return NextResponse.json(
        { error: "End date cannot be earlier than start date." },
        { status: 400 },
      );
    }

    // Create new or update existing preferences for this student
    const application = db
      ? await Application.findOneAndUpdate(
          { userId: currentUser.userId },
          {
            userId: currentUser.userId,
            licenceNumber,
            preferredLocation,
            startDate,
            endDate,
          },
          { upsert: true, new: true, runValidators: true },
        ).lean()
      : upsertFallbackApplication(currentUser.userId, {
          licenceNumber,
          preferredLocation,
          startDate,
          endDate,
        });

    return NextResponse.json(
      {
        success: true,
        application: JSON.parse(JSON.stringify(application)),
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Application save error:", error);
    return NextResponse.json(
      { error: "Failed to save booking preferences. Please try again." },
      { status: 500 },
    );
  }
}
