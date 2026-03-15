export interface RedditPost {
  id: string;
  title: string;
  subreddit: string;
  author: string;
  score: number;
  num_comments: number;
  url: string;
  permalink: string;
  thumbnail: string | null;
  created_utc: number;
}

export interface RedditData {
  posts: RedditPost[];
}
