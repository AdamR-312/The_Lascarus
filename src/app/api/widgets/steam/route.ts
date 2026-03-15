import { NextResponse } from "next/server";
import { fetchSteam } from "@/lib/fetchers/steam";

export async function GET() {
  try {
    const data = await fetchSteam();
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
