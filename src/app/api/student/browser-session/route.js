import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { upsertFallbackSession } from "@/lib/fallbackStore";
import Session from "@/models/Session";

export async function POST(request) {
  try {
    const currentUser = await getCurrentUser();
    const body = await request.json().catch(() => ({}));
    const centres = Array.isArray(body.centres) ? body.centres : [];
    const sessionLabel =
      centres.length > 0
        ? `Watching ${centres.map((c) => c.name).join(", ")}`
        : "UK Cloud Browser";

    const db = await connectDB();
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
        });

    return NextResponse.json(
      {
        success: true,
        session: JSON.parse(JSON.stringify(session)),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Launch browser session error:", error);
    return NextResponse.json(
      { error: "Failed to launch cloud browser session." },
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
