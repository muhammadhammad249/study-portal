import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { addFallbackSupportMessage } from "@/lib/fallbackStore";
import SupportMessage from "@/models/SupportMessage";

const ALLOWED_CATEGORIES = [
  "PAYMENT_VERIFICATION",
  "CLOUD_BROWSER_ACCESS",
  "BOOKING_PREFERENCES",
  "GENERAL_INQUIRY",
];

export async function POST(request) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in again." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const category = ALLOWED_CATEGORIES.includes(body.category)
      ? body.category
      : "GENERAL_INQUIRY";
    const subject = String(body.subject || "").trim();
    const message = String(body.message || "").trim();

    if (subject.length < 4 || subject.length > 140) {
      return NextResponse.json(
        { error: "Subject must be between 4 and 140 characters." },
        { status: 400 }
      );
    }

    if (message.length < 15 || message.length > 2000) {
      return NextResponse.json(
        { error: "Message must be between 15 and 2000 characters." },
        { status: 400 }
      );
    }

    const db = await connectDB();

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    const ticketNumber = `SC-${randomCode}`;

    const created = db
      ? await SupportMessage.create({
          userId: currentUser.userId,
          ticketNumber,
          fullName: currentUser.fullName || "Student",
          email: currentUser.email || "",
          category,
          subject,
          message,
        })
      : addFallbackSupportMessage({
          userId: currentUser.userId,
          ticketNumber,
          fullName: currentUser.fullName || "Student",
          email: currentUser.email || "",
          category,
          subject,
          message,
        });

    return NextResponse.json(
      {
        success: true,
        ticketNumber: created.ticketNumber,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Support ticket error:", error);
    return NextResponse.json(
      { error: "Failed to submit support request. Please try again." },
      { status: 500 }
    );
  }
}