import { describe, expect, it } from "vitest";
import {
  ARTICLES_PER_PAGE,
  filterAndSortPublishedArticles,
  formatArticleDate,
  getLocalPublishedArticleSummaries,
  LATEST_ARTICLES_LIMIT,
  paginateArticles,
  selectLatestPublishedArticles,
  type TechnicalArticleSummary,
} from "@/lib/technical-articles";

const FIXED_NOW = new Date("2026-11-30T12:00:00Z");

function makeArticle(
  index: number,
  date: string,
  status: "published" | "draft" = "published",
  slugOverride?: string
): TechnicalArticleSummary {
  const slug = slugOverride ?? `article-${index}`;
  return {
    slug,
    status,
    publishedAt: date,
    category: "GAS HANDLING",
    title: `Article ${index}`,
    summary: `Summary ${index}`,
    href: `/technical-exchange/${slug}`,
  };
}

describe("Technical Exchange published articles & pagination", () => {
  it("filters out drafts, future-scheduled articles, and duplicates, then sorts newest to oldest", () => {
    const input = [
      makeArticle(1, "2026-01-10", "published"),
      makeArticle(2, "2026-11-29", "draft"),
      makeArticle(3, "2026-11-30", "published"),
      makeArticle(4, "2026-06-15", "published"),
      makeArticle(5, "2026-12-01", "published"), // future scheduled
      makeArticle(6, "2026-06-15", "published", "article-4"), // duplicate slug
    ];

    const result = filterAndSortPublishedArticles(input, FIXED_NOW);
    expect(result.map((a) => a.slug)).toEqual([
      "article-3",
      "article-4",
      "article-1",
    ]);
  });

  it("hides pagination when there are 0 published articles", () => {
    const page = paginateArticles([], 1, ARTICLES_PER_PAGE);
    expect(page.items).toHaveLength(0);
    expect(page.totalPages).toBe(0);
    expect(page.showPagination).toBe(false);
  });

  it("hides pagination when there are 1 to 9 published articles", () => {
    const one = paginateArticles([makeArticle(1, "2026-11-30")], 1);
    expect(one.items).toHaveLength(1);
    expect(one.totalPages).toBe(1);
    expect(one.showPagination).toBe(false);

    const nine = paginateArticles(
      Array.from({ length: 9 }, (_, i) => makeArticle(i + 1, "2026-11-30")),
      1
    );
    expect(nine.items).toHaveLength(9);
    expect(nine.totalPages).toBe(1);
    expect(nine.showPagination).toBe(false);
  });

  it("paginates automatically at 9 per page when there are more than 9 articles", () => {
    const twenty = Array.from({ length: 20 }, (_, i) =>
      makeArticle(i + 1, `2026-11-${String(20 - i).padStart(2, "0")}`)
    );

    const p1 = paginateArticles(twenty, 1);
    expect(p1.showPagination).toBe(true);
    expect(p1.totalPages).toBe(3);
    expect(p1.items).toHaveLength(9);

    const p2 = paginateArticles(twenty, 2);
    expect(p2.items).toHaveLength(9);
    expect(p2.currentPage).toBe(2);

    const p3 = paginateArticles(twenty, 3);
    expect(p3.items).toHaveLength(2);
    expect(p3.currentPage).toBe(3);
  });

  it("selects up to 4 latest published articles for sidebar, excluding drafts, future posts, and duplicates", () => {
    // 0 published -> empty (sidebar module hides itself)
    expect(
      selectLatestPublishedArticles(
        [
          makeArticle(1, "2026-11-20", "draft"),
          makeArticle(2, "2026-12-10", "published"),
        ],
        LATEST_ARTICLES_LIMIT,
        FIXED_NOW
      )
    ).toEqual([]);

    // 1 published -> returns 1 (no placeholder slots)
    const single = selectLatestPublishedArticles(
      [makeArticle(1, "2026-11-30", "published")],
      LATEST_ARTICLES_LIMIT,
      FIXED_NOW
    );
    expect(single.map((a) => a.slug)).toEqual(["article-1"]);

    // 6 published + draft + future + duplicate -> returns strictly newest 4 unique
    const many = [
      makeArticle(1, "2026-05-01", "published"),
      makeArticle(2, "2026-10-01", "published"),
      makeArticle(3, "2026-11-28", "published"),
      makeArticle(4, "2026-08-15", "published"),
      makeArticle(5, "2026-11-30", "published"),
      makeArticle(6, "2026-09-20", "published"),
      makeArticle(7, "2026-11-30", "draft"),
      makeArticle(8, "2026-12-02", "published"),
      makeArticle(9, "2026-11-30", "published", "article-5"),
    ];
    const latest4 = selectLatestPublishedArticles(
      many,
      LATEST_ARTICLES_LIMIT,
      FIXED_NOW
    );
    expect(latest4.map((a) => a.slug)).toEqual([
      "article-5",
      "article-3",
      "article-2",
      "article-6",
    ]);
  });

  it("returns only real published local articles with valid routes and dates", () => {
    const published = getLocalPublishedArticleSummaries(FIXED_NOW);
    expect(published.length).toBeGreaterThanOrEqual(1);
    for (const article of published) {
      expect(article.status).toBe("published");
      expect(article.href).toBe(`/technical-exchange/${article.slug}`);
      expect(formatArticleDate(article.publishedAt)).toMatch(
        /\w{3} \d{1,2}, \d{4}/
      );
    }
  });
});
