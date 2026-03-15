import { fetchYouTube } from "@/lib/fetchers/youtube";
import Image from "next/image";
import { truncate } from "@/lib/utils";

function formatViews(n: string) {
  const num = parseInt(n, 10);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M views`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(0)}K views`;
  return `${num} views`;
}

export async function YouTubeWidget() {
  let data;
  try {
    data = await fetchYouTube();
  } catch {
    return (
      <div className="rounded-xl border border-border bg-card p-4 col-span-2">
        <p className="text-xs text-muted-foreground">YouTube unavailable — check your API key.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4 col-span-2 space-y-3">
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
        Trending on YouTube
      </h2>
      <ul className="divide-y divide-border">
        {data.videos.slice(0, 6).map((video) => (
          <li key={video.id} className="py-2.5">
            <a
              href={`https://youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex gap-3 items-start"
            >
              <Image
                src={video.thumbnail}
                alt={video.title}
                width={80}
                height={45}
                className="rounded shrink-0 object-cover"
              />
              <div className="min-w-0 space-y-0.5">
                <p className="text-sm font-medium group-hover:text-primary transition-colors leading-snug">
                  {truncate(video.title, 80)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {video.channelTitle} &middot; {formatViews(video.viewCount)}
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
