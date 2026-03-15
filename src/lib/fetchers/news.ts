import { NewsData } from "@/types/news";

export async function fetchNews(): Promise<NewsData> {
  const { NEWS_API_KEY, NEWS_COUNTRY, NEWS_CATEGORY } = process.env;
  if (!NEWS_API_KEY) throw new Error("Missing NEWS_API_KEY");

  const country = NEWS_COUNTRY ?? "us";
  const category = NEWS_CATEGORY ?? "general";

  const res = await fetch(
    `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&pageSize=10&apiKey=${NEWS_API_KEY}`,
    { next: { revalidate: 900 } }
  );

  if (!res.ok) throw new Error("News API error");
  const data = await res.json();

  return { articles: data.articles ?? [] };
}
