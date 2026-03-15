import { fetchNews } from "@/lib/fetchers/news";
import { timeAgo, truncate } from "@/lib/utils";

export async function NewsWidget() {
  let data;
  try {
    data = await fetchNews();
  } catch {
    return (
      <div className="rounded-xl border border-border bg-card p-4 col-span-2">
        <p className="text-xs text-muted-foreground">News unavailable — check your API key.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4 col-span-2 space-y-3">
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
        Top News
      </h2>
      <ul className="divide-y divide-border">
        {data.articles.slice(0, 8).map((article, i) => (
          <li key={i} className="py-2.5">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group space-y-0.5"
            >
              <p className="text-sm font-medium group-hover:text-primary transition-colors leading-snug">
                {truncate(article.title, 100)}
              </p>
              <p className="text-xs text-muted-foreground">
                {article.source.name} &middot; {timeAgo(article.publishedAt)}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
