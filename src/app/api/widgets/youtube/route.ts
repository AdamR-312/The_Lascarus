import { NextResponse } from "next/server";
import { fetchYouTube } from "@/lib/fetchers/youtube";

export async function GET() {
  try {
    const data = await fetchYouTube();
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
