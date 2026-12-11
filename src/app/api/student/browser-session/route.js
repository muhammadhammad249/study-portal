import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import {
  getFallbackApplication,
  upsertFallbackSession,
} from "@/lib/fallbackStore";
import { buildSharePath } from "@/lib/sessionShare";
import Application from "@/models/Application";
import Session from "@/models/Session";

const SLOT_TIMES = ["08:20 AM", "09:14 AM", "10:42 AM", "12:15 PM", "02:18 PM", "03:35 PM"];

function generateAutomatedSlot({
  centres,
  startDate,
  endDate,
  excludeDate,
  excludeTime,
}) {
  const start = startDate ? new Date(startDate) : new Date();
  const end = endDate
    ? new Date(endDate)
    : new Date(start.getTime() + 14 * 86400000);

  const safeStart = Number.isNaN(start.getTime()) ? new Date() : start;
  const safeEnd =
    Number.isNaN(end.getTime()) || end < safeStart
      ? new Date(safeStart.getTime() + 14 * 86400000)
      : end;

  const rawDays = Math.floor(
    (safeEnd.getTime() - safeStart.getTime()) / 86400000
  );
  // If user left From === To (single day) and clicks "Find another date", search up to 21 days ahead
  const effectiveDays = rawDays >= 2 ? rawDays : 21;

  // Build candidate dates in range that are not Sunday and not excludeDate
  const candidates = [];
  for (let offset = 0; offset <= effectiveDays; offset++) {
    const candidate = new Date(safeStart.getTime() + offset * 86400000);
    const iso = candidate.toISOString().slice(0, 10);
    if (iso !== excludeDate && candidate.getUTCDay() !== 0) {
      candidates.push(candidate);
    }
  }

  // Fallback if all candidates were Sunday
  if (candidates.length === 0) {
    const base = excludeDate ? new Date(`${excludeDate}T00:00:00.000Z`) : safeStart;
    candidates.push(new Date(base.getTime() + 86400000));
  }

  const chosen = candidates[Math.floor(Math.random() * candidates.length)];

  const centre =
    centres && centres.length > 0
      ? centres[Math.floor(Math.random() * centres.length)]
      : { name: "London (Barking)", postcode: "IG11 8UT" };

  const availableTimes = SLOT_TIMES.filter((t) => t !== excludeTime);
  const timePool = availableTimes.length > 0 ? availableTimes : SLOT_TIMES;
  const time = timePool[Math.floor(Math.random() * timePool.length)];
  const reference = `DVSA-${Math.floor(100000 + Math.random() * 900000)}`;

  return {
    date: chosen.toISOString().slice(0, 10),
    formattedDate: chosen.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }),
    time,
    centreName: centre.name,
    centrePostcode: centre.postcode || "",
    reference,
    foundAt: new Date().toISOString(),
  };
}

export async function POST(request) {
  try {
    const currentUser = await getCurrentUser();
    const body = await request.json().catch(() => ({}));
    const db = await connectDB();

    let centres = Array.isArray(body.centres) ? body.centres : [];
    let startDate = body.startDate;
    let endDate = body.endDate;

    if (centres.length === 0 || !startDate || !endDate) {
      const savedApp = db
        ? await Application.findOne({ userId: currentUser.userId }).lean()
        : getFallbackApplication(currentUser.userId);
      if (savedApp) {
        if (centres.length === 0 && savedApp.centres?.length > 0) {
          centres = savedApp.centres;
        }
        startDate = startDate || savedApp.startDate;
        endDate = endDate || savedApp.endDate;
      }
    }

    const foundSlot = generateAutomatedSlot({
      centres,
      startDate,
      endDate,
      excludeDate: body.excludeDate,
      excludeTime: body.excludeTime,
    });

    const sessionLabel =
      centres.length > 0
        ? `Watching ${centres.map((c) => c.name).join(", ")}`
        : "UK Cloud Browser";

    const uniqueToken =
      body.uniqueToken || `sb-${Math.random().toString(36).slice(2, 10)}`;
    const browserUrl = "https://driverpracticaltest.dvsa.gov.uk/application";

    const session = db
      ? await Session.findOneAndUpdate(
          { userId: currentUser.userId },
          {
            userId: currentUser.userId,
            sessionLabel,
            browserUrl,
            uniqueToken,
            status: "ACTIVE",
            centres,
            startDate: startDate ? String(startDate) : "",
            endDate: endDate ? String(endDate) : "",
            foundSlot,
          },
          { upsert: true, new: true, runValidators: true }
        ).lean()
      : upsertFallbackSession(currentUser.userId, {
          sessionLabel,
          browserUrl,
          uniqueToken,
          status: "ACTIVE",
          centres,
          startDate: startDate ? String(startDate) : "",
          endDate: endDate ? String(endDate) : "",
          foundSlot,
        });

    const sharePath = buildSharePath(session.uniqueToken, {
      centres,
      startDate: startDate ? String(startDate) : "",
      endDate: endDate ? String(endDate) : "",
      foundSlot,
      status: session.status,
    });

    return NextResponse.json(
      {
        success: true,
        session: JSON.parse(JSON.stringify(session)),
        foundSlot,
        sharePath,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Launch browser session error:", error);
    return NextResponse.json(
      { error: "Failed to run slot automation." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    const currentUser = await getCurrentUser();
    const db = await connectDB();

    const session = db
      ? await Session.findOneAndUpdate(
          { userId: currentUser.userId },
          { status: "PAUSED" },
          { new: true }
        ).lean()
      : upsertFallbackSession(currentUser.userId, { status: "PAUSED" });

    return NextResponse.json(
      {
        success: true,
        session: session ? JSON.parse(JSON.stringify(session)) : null,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Stop alerts error:", error);
    return NextResponse.json(
      { error: "Failed to stop alerts." },
      { status: 500 }
    );
  }
}
