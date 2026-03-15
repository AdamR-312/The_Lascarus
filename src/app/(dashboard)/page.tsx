import { Suspense } from "react";
import { WeatherWidget } from "@/components/widgets/WeatherWidget";
import { NewsWidget } from "@/components/widgets/NewsWidget";
import { RedditWidget } from "@/components/widgets/RedditWidget";
import { YouTubeWidget } from "@/components/widgets/YouTubeWidget";
import { SteamWidget } from "@/components/widgets/SteamWidget";
import { CalendarWidget } from "@/components/widgets/CalendarWidget";
import { IMessagesWidget } from "@/components/widgets/IMessagesWidget";
import { JobsWidget } from "@/components/widgets/JobsWidget";

function WidgetSkeleton({ cols = 1 }: { cols?: number }) {
  return (
    <div
      className={`rounded-xl border border-border bg-card p-4 animate-pulse col-span-${cols}`}
      style={{ minHeight: 160 }}
    >
      <div className="h-3 w-24 bg-muted rounded mb-4" />
      <div className="space-y-2">
        <div className="h-3 bg-muted rounded w-full" />
        <div className="h-3 bg-muted rounded w-3/4" />
        <div className="h-3 bg-muted rounded w-1/2" />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-min">
      {/* Row 1: Weather (1 col) + Calendar (1 col) + Jobs summary (2 cols) */}
      <Suspense fallback={<WidgetSkeleton cols={1} />}>
        <WeatherWidget />
      </Suspense>
      <Suspense fallback={<WidgetSkeleton cols={1} />}>
        <CalendarWidget />
      </Suspense>
      <Suspense fallback={<WidgetSkeleton cols={2} />}>
        <JobsWidget />
      </Suspense>

      {/* Row 2: News (2 cols) + Reddit (2 cols) */}
      <Suspense fallback={<WidgetSkeleton cols={2} />}>
        <NewsWidget />
      </Suspense>
      <Suspense fallback={<WidgetSkeleton cols={2} />}>
        <RedditWidget />
      </Suspense>

      {/* Row 3: YouTube (2 cols) + Steam (1 col) + iMessages (1 col) */}
      <Suspense fallback={<WidgetSkeleton cols={2} />}>
        <YouTubeWidget />
      </Suspense>
      <Suspense fallback={<WidgetSkeleton cols={1} />}>
        <SteamWidget />
      </Suspense>
      <Suspense fallback={<WidgetSkeleton cols={1} />}>
        <IMessagesWidget />
      </Suspense>
    </div>
  );
}
