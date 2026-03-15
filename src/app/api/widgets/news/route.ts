import { NextResponse } from "next/server";
import { fetchNews } from "@/lib/fetchers/news";

export async function GET() {
  try {
    const data = await fetchNews();
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
