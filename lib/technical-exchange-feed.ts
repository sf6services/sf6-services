import { getRecentPosts } from "@/lib/wordpress";
import { stripHtml, truncateHtml } from "@/lib/metadata";
import {
  filterAndSortPublishedArticles,
  getLocalPublishedArticleSummaries,
  LATEST_ARTICLES_LIMIT,
  selectLatestPublishedArticles,
  type TechnicalArticleSummary,
} from "@/lib/technical-articles";

function normalizeWordPressDate(dateGmt?: string, dateLocal?: string): string {
  const raw = (dateGmt || dateLocal || "").trim();
  if (!raw) return "";
  if (dateGmt && !/[zZ]|[+-]\d{2}:?\d{2}$/.test(raw)) {
    return `${raw}Z`;
  }
  return raw;
}

/**
 * Loads all real, published (non-draft, non-future) articles for Technical Exchange:
 * 1. Local published articles from lib/technical-articles.ts (status === "published").
 * 2. Live published posts from WordPress REST API when WORDPRESS_URL is configured.
 * Deduplicates by slug and sorts strictly newest-to-oldest by publication date.
 */
export async function getPublishedTechnicalArticles(
  now: Date = new Date()
): Promise<TechnicalArticleSummary[]> {
  const localPublished = getLocalPublishedArticleSummaries(now);
  const bySlug = new Map<string, TechnicalArticleSummary>(
    localPublished.map((item) => [item.slug.trim().toLowerCase(), item])
  );

  if (process.env.WORDPRESS_URL) {
    const wpPosts = await getRecentPosts();
    for (const post of wpPosts) {
      if (post.status !== "publish") continue;
      const slugKey = post.slug.trim().toLowerCase();
      if (!slugKey || bySlug.has(slugKey)) continue;

      const embedded = post._embedded as
        | {
            "wp:featuredmedia"?: Array<{ source_url?: string }>;
            "wp:term"?: Array<Array<{ name?: string }>>;
          }
        | undefined;

      const coverImage = embedded?.["wp:featuredmedia"]?.[0]?.source_url;
      const categoryName =
        embedded?.["wp:term"]?.[0]?.[0]?.name || "TECHNICAL EXCHANGE";

      bySlug.set(slugKey, {
        slug: post.slug,
        status: "published",
        publishedAt: normalizeWordPressDate(post.date_gmt, post.date),
        category: categoryName.toUpperCase(),
        title: stripHtml(post.title.rendered),
        summary: truncateHtml(post.excerpt.rendered || post.content.rendered, 28),
        coverImage: coverImage || undefined,
        href: `/technical-exchange/${post.slug}`,
      });
    }
  }

  return filterAndSortPublishedArticles(Array.from(bySlug.values()), now);
}

/**
 * Loads up to `limit` (default 4) latest published articles for the article sidebar.
 */
export async function getLatestPublishedTechnicalArticles(
  limit: number = LATEST_ARTICLES_LIMIT,
  now: Date = new Date()
): Promise<TechnicalArticleSummary[]> {
  const allPublished = await getPublishedTechnicalArticles(now);
  return selectLatestPublishedArticles(allPublished, limit, now);
}
