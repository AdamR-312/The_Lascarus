import { RedditData } from "@/types/reddit";

let cachedToken: { value: string; expiresAt: number } | null = null;

async function getRedditToken(): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expiresAt) {
    return cachedToken.value;
  }

  const { REDDIT_CLIENT_ID, REDDIT_CLIENT_SECRET } = process.env;
  if (!REDDIT_CLIENT_ID || !REDDIT_CLIENT_SECRET) throw new Error("Missing Reddit credentials");

  const res = await fetch("https://www.reddit.com/api/v1/access_token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${REDDIT_CLIENT_ID}:${REDDIT_CLIENT_SECRET}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": "Lascarus-Dashboard/1.0",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Reddit auth failed");
  const data = await res.json();
  cachedToken = { value: data.access_token, expiresAt: Date.now() + data.expires_in * 1000 - 60000 };
  return cachedToken.value;
}

export async function fetchReddit(): Promise<RedditData> {
  const subreddits = (process.env.REDDIT_SUBREDDITS ?? "worldnews,technology,gaming")
    .split(",")
    .map((s) => s.trim())
    .join("+");

  const token = await getRedditToken();

  const res = await fetch(`https://oauth.reddit.com/r/${subreddits}/hot?limit=15`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "User-Agent": "Lascarus-Dashboard/1.0",
    },
    next: { revalidate: 900 },
  });

  if (!res.ok) throw new Error("Reddit API error");
  const data = await res.json();

  const posts = data.data.children.map(
    (child: { data: Record<string, unknown> }) => {
      const p = child.data;
      return {
        id: p.id as string,
        title: p.title as string,
        subreddit: p.subreddit as string,
        author: p.author as string,
        score: p.score as number,
        num_comments: p.num_comments as number,
        url: p.url as string,
        permalink: `https://reddit.com${p.permalink as string}`,
        thumbnail:
          typeof p.thumbnail === "string" && p.thumbnail.startsWith("http")
            ? p.thumbnail
            : null,
        created_utc: p.created_utc as number,
      };
    }
  );

  return { posts };
}
