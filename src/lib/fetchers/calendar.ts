import { CalendarData } from "@/types/calendar";

export async function fetchCalendar(accessToken: string): Promise<CalendarData> {
  const now = new Date().toISOString();
  const weekLater = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

  const res = await fetch(
    `https://www.googleapis.com/calendar/v3/calendars/primary/events?timeMin=${now}&timeMax=${weekLater}&orderBy=startTime&singleEvents=true&maxResults=10`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
      next: { revalidate: 300 },
    }
  );

  if (!res.ok) throw new Error("Calendar API error");
  const data = await res.json();

  return { events: data.items ?? [] };
}
