import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { fetchCalendar } from "@/lib/fetchers/calendar";
import { formatDate } from "@/lib/utils";
import { CalendarDays } from "lucide-react";

export async function CalendarWidget() {
  const session = await getServerSession(authOptions);

  if (!session?.accessToken) {
    return (
      <div className="rounded-xl border border-border bg-card p-4 col-span-1">
        <p className="text-xs text-muted-foreground">Calendar requires Google sign-in.</p>
      </div>
    );
  }

  let data;
  try {
    data = await fetchCalendar(session.accessToken);
  } catch {
    return (
      <div className="rounded-xl border border-border bg-card p-4 col-span-1">
        <p className="text-xs text-muted-foreground">Calendar unavailable.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4 col-span-1 space-y-3">
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-2">
        <CalendarDays size={14} /> Upcoming Events
      </h2>
      {data.events.length === 0 ? (
        <p className="text-sm text-muted-foreground">No upcoming events.</p>
      ) : (
        <ul className="divide-y divide-border">
          {data.events.map((event) => {
            const start = event.start.dateTime ?? event.start.date ?? "";
            return (
              <li key={event.id} className="py-2.5">
                <a href={event.htmlLink} target="_blank" rel="noopener noreferrer" className="group space-y-0.5">
                  <p className="text-sm font-medium group-hover:text-primary transition-colors">
                    {event.summary}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {start ? formatDate(start, "EEE MMM d, h:mm a") : "All day"}
                    {event.location && ` · ${event.location}`}
                  </p>
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
