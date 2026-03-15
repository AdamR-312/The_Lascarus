import { NextResponse } from "next/server";
import { fetchWeather } from "@/lib/fetchers/weather";

export async function GET() {
  try {
    const data = await fetchWeather();
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
