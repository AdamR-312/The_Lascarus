import { NextResponse } from "next/server";
import { fetchReddit } from "@/lib/fetchers/reddit";

export async function GET() {
  try {
    const data = await fetchReddit();
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
