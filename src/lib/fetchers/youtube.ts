import { YouTubeData } from "@/types/youtube";

export async function fetchYouTube(): Promise<YouTubeData> {
  const { YOUTUBE_API_KEY, YOUTUBE_REGION_CODE } = process.env;
  if (!YOUTUBE_API_KEY) throw new Error("Missing YOUTUBE_API_KEY");

  const regionCode = YOUTUBE_REGION_CODE ?? "US";

  const res = await fetch(
    `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&chart=mostPopular&regionCode=${regionCode}&maxResults=10&key=${YOUTUBE_API_KEY}`,
    { next: { revalidate: 1800 } }
  );

  if (!res.ok) throw new Error("YouTube API error");
  const data = await res.json();

  const videos = (data.items ?? []).map((item: Record<string, unknown>) => {
    const snippet = item.snippet as Record<string, unknown>;
    const statistics = item.statistics as Record<string, string>;
    const thumbnails = snippet.thumbnails as Record<string, { url: string }>;
    return {
      id: item.id as string,
      title: snippet.title as string,
      channelTitle: snippet.channelTitle as string,
      thumbnail: thumbnails?.medium?.url ?? thumbnails?.default?.url ?? "",
      viewCount: statistics?.viewCount ?? "0",
      publishedAt: snippet.publishedAt as string,
    };
  });

  return { videos };
}
