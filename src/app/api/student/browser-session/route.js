import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import {
  getFallbackApplication,
  upsertFallbackSession,
} from "@/lib/fallbackStore";
import Application from "@/models/Application";
import Session from "@/models/Session";

const SLOT_TIMES = ["08:20 AM", "09:14 AM", "10:42 AM", "12:15 PM", "02:18 PM", "03:35 PM"];

function generateAutomatedSlot({ centres, startDate, endDate, excludeDate }) {
  const start = startDate ? new Date(startDate) : new Date();
  const end = endDate ? new Date(endDate) : new Date(start.getTime() + 14 * 86400000);

  const safeStart = Number.isNaN(start.getTime()) ? new Date() : start;
  const safeEnd =
    Number.isNaN(end.getTime()) || end < safeStart
      ? new Date(safeStart.getTime() + 14 * 86400000)
      : end;

  const totalDays = Math.max(
    1,
    Math.floor((safeEnd.getTime() - safeStart.getTime()) / 86400000)
  );

  // Pick a date within the user's selected range (avoiding Sunday if possible)
  let chosen = new Date(safeStart.getTime());
  for (let attempt = 0; attempt < 10; attempt++) {
    const offset =
      totalDays <= 1 ? 0 : Math.floor(Math.random() * (totalDays + 1));
    const candidate = new Date(safeStart.getTime() + offset * 86400000);
    const iso = candidate.toISOString().slice(0, 10);
    if (candidate.getDay() !== 0 && iso !== excludeDate) {
      chosen = candidate;
      break;
    }
    chosen = candidate;
  }

  const centre =
    centres && centres.length > 0
      ? centres[Math.floor(Math.random() * centres.length)]
      : { name: "London (Barking)", postcode: "IG11 8UT" };

  const time = SLOT_TIMES[Math.floor(Math.random() * SLOT_TIMES.length)];
  const reference = `DVSA-${Math.floor(100000 + Math.random() * 900000)}`;

  return {
    date: chosen.toISOString().slice(0, 10),
    formattedDate: chosen.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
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
    });

    const sessionLabel =
      centres.length > 0
        ? `Watching ${centres.map((c) => c.name).join(", ")}`
        : "UK Cloud Browser";

    const uniqueToken = `sb-${Math.random().toString(36).slice(2, 10)}`;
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
          },
          { upsert: true, new: true, runValidators: true }
        ).lean()
      : upsertFallbackSession(currentUser.userId, {
          sessionLabel,
          browserUrl,
          uniqueToken,
          status: "ACTIVE",
          foundSlot,
        });

    return NextResponse.json(
      {
        success: true,
        session: JSON.parse(JSON.stringify(session)),
        foundSlot,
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
