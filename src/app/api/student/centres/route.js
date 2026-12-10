import { NextResponse } from "next/server";
import { searchUkCentres } from "@/lib/ukCentres";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") || "";
  const results = searchUkCentres(query);
  return NextResponse.json({ results }, { status: 200 });
}
