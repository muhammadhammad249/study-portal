import { NextResponse } from "next/server";
import { findNearestCentres, searchUkCentres } from "@/lib/ukCentres";

const FULL_UK_POSTCODE_REGEX = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = String(searchParams.get("q") || "").trim();

  if (!query) {
    return NextResponse.json({ results: [] }, { status: 200 });
  }

  // If the user typed a full UK postcode, try postcodes.io to rank nearest DVSA centres by distance
  if (FULL_UK_POSTCODE_REGEX.test(query)) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 2000);
      const res = await fetch(
        `https://api.postcodes.io/postcodes/${encodeURIComponent(query)}`,
        { signal: controller.signal }
      );
      clearTimeout(timeout);

      if (res.ok) {
        const data = await res.json();
        const lat = data?.result?.latitude;
        const lng = data?.result?.longitude;
        if (typeof lat === "number" && typeof lng === "number") {
          return NextResponse.json(
            { results: findNearestCentres(lat, lng, 10) },
            { status: 200 }
          );
        }
      }
    } catch {
      // Fall back to local prefix/city search if offline or postcodes.io times out
    }
  }

  const results = searchUkCentres(query);
  return NextResponse.json({ results }, { status: 200 });
}
