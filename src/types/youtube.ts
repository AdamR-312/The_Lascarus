export interface YouTubeVideo {
  id: string;
  title: string;
  channelTitle: string;
  thumbnail: string;
  viewCount: string;
  publishedAt: string;
}

export interface YouTubeData {
  videos: YouTubeVideo[];
}
