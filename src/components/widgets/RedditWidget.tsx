import { fetchReddit } from "@/lib/fetchers/reddit";
import { truncate } from "@/lib/utils";
import { ArrowUp, MessageSquare } from "lucide-react";

export async function RedditWidget() {
  let data;
  try {
    data = await fetchReddit();
  } catch {
    return (
      <div className="rounded-xl border border-border bg-card p-4 col-span-2">
        <p className="text-xs text-muted-foreground">Reddit unavailable — check your API credentials.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4 col-span-2 space-y-3">
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
        Reddit Hot
      </h2>
      <ul className="divide-y divide-border">
        {data.posts.slice(0, 8).map((post) => (
          <li key={post.id} className="py-2.5">
            <a
              href={post.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="group space-y-1"
            >
              <p className="text-sm font-medium group-hover:text-primary transition-colors leading-snug">
                {truncate(post.title, 100)}
              </p>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="text-accent-foreground font-medium">r/{post.subreddit}</span>
                <span className="flex items-center gap-0.5">
                  <ArrowUp size={11} /> {post.score.toLocaleString()}
                </span>
                <span className="flex items-center gap-0.5">
                  <MessageSquare size={11} /> {post.num_comments.toLocaleString()}
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
