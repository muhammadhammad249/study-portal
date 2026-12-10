import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { addFallbackSupportMessage } from "@/lib/fallbackStore";
import SupportMessage from "@/models/SupportMessage";

const ONE_HOUR_MS = 60 * 60 * 1000;
const HTML_TAG_REGEX = /<[^>]*>/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getRateLimitMap() {
  if (!globalThis.__contactRateLimitMap) {
    globalThis.__contactRateLimitMap = new Map();
  }
  return globalThis.__contactRateLimitMap;
}

function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "local-connection";
}

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    const rateMap = getRateLimitMap();
    const lastSentAt = rateMap.get(ip);

    if (lastSentAt && Date.now() - lastSentAt < ONE_HOUR_MS) {
      return NextResponse.json(
        {
          error:
            "You've already sent a message recently. Please try again later.",
          rateLimited: true,
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot check
    if (body.website && String(body.website).trim().length > 0) {
      return NextResponse.json(
        { error: "Invalid submission." },
        { status: 400 }
      );
    }

    const firstName = String(body.firstName || "").trim();
    const email = String(body.email || "").trim();
    const message = String(body.message || "").trim();

    const fieldErrors = {};

    if (firstName.length < 1 || firstName.length > 60) {
      fieldErrors.firstName = "First name must be between 1 and 60 characters.";
    } else if (HTML_TAG_REGEX.test(firstName)) {
      fieldErrors.firstName = "HTML tags are not allowed.";
    }

    if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = "Please enter a valid email address.";
    } else if (HTML_TAG_REGEX.test(email)) {
      fieldErrors.email = "HTML tags are not allowed.";
    }

    if (message.length < 10 || message.length > 5000) {
      fieldErrors.message = "Message must be between 10 and 5,000 characters.";
    } else if (HTML_TAG_REGEX.test(message)) {
      fieldErrors.message = "HTML tags are not allowed.";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        { error: "Please check the highlighted fields.", fieldErrors },
        { status: 400 }
      );
    }

    const currentUser = await getCurrentUser();
    const db = await connectDB();
    const ticketNumber = `SP-${Math.floor(100000 + Math.random() * 900000)}`;

    // TODO: Wire SMTP / Resend email transport using env variables (e.g. process.env.SUPPORT_EMAIL)
    if (db) {
      await SupportMessage.create({
        userId: currentUser.userId,
        ticketNumber,
        fullName: firstName,
        email,
        category: "GENERAL_INQUIRY",
        subject: "Contact form message",
        message,
      });
    } else {
      addFallbackSupportMessage({
        userId: currentUser.userId,
        ticketNumber,
        fullName: firstName,
        email,
        category: "GENERAL_INQUIRY",
        subject: "Contact form message",
        message,
      });
    }

    rateMap.set(ip, Date.now());

    return NextResponse.json(
      {
        success: true,
        ticketNumber,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again or email us directly." },
      { status: 500 }
    );
  }
}
