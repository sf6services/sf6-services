"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "@/components/i18n/link";
import { ArrowRight, FileText, Search } from "lucide-react";
import {
  ARTICLES_PER_PAGE,
  formatArticleDate,
  paginateArticles,
  type TechnicalArticleSummary,
} from "@/lib/technical-articles";

interface TechnicalExchangeListProps {
  articles: TechnicalArticleSummary[];
}

export function TechnicalExchangeList({
  articles,
}: TechnicalExchangeListProps) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredArticles = useMemo(() => {
    if (!normalizedQuery) return articles;
    return articles.filter((article) => {
      const formattedDate = formatArticleDate(article.publishedAt);
      const haystack =
        `${article.category} ${formattedDate} ${article.title} ${article.summary}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [articles, normalizedQuery]);

  const { items, totalPages, currentPage, showPagination } = paginateArticles(
    filteredArticles,
    page,
    ARTICLES_PER_PAGE
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  const handleSearchChange = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  return (
    <section className="flex-1 bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-[32px] px-[24px] py-[48px]">
        {/* Section Heading + Article Search Row */}
        <div className="flex flex-col gap-[16px] sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-[28px] font-bold leading-[34px] text-[#6D1321] lg:text-[36px] lg:leading-[42px]">
            Latest articles
          </h2>

          <form
            onSubmit={handleSubmit}
            role="search"
            aria-label="Search technical articles"
            className="flex w-full sm:w-[320px]"
          >
            <input
              type="search"
              value={query}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search articles"
              className="w-full flex-1 rounded-l-[8px] border border-r-0 border-[#E4E2E3] bg-white px-[16px] py-[8px] text-[14px] font-normal leading-[20px] text-[#1E1B1C] placeholder:text-[#625D5E] outline-none transition focus:border-[#BA0C2F]"
            />
            <button
              type="submit"
              aria-label="Submit article search"
              className="flex shrink-0 cursor-pointer items-center justify-center rounded-r-[8px] bg-[#6D1321] px-[16px] text-white transition hover:bg-[#1A0408]"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Empty state when there are zero published articles */}
        {articles.length === 0 ? (
          <div className="rounded-[12px] border border-[#E4E2E3] bg-[#F4F4F5] px-6 py-16 text-center">
            <p className="text-[16px] font-medium leading-[24px] text-[#625D5E]">
              Technical articles are coming soon.
            </p>
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="rounded-[12px] border border-[#E4E2E3] bg-[#F4F4F5] px-6 py-12 text-center">
            <p className="text-[15px] font-medium leading-[22px] text-[#625D5E]">
              No matching articles found for &ldquo;{query.trim()}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => handleSearchChange("")}
              className="mt-4 inline-flex cursor-pointer items-center rounded-full border border-[#BA0C2F] px-4 py-1.5 text-[13px] font-medium text-[#BA0C2F] transition hover:bg-[#BA0C2F] hover:text-white"
            >
              Clear search
            </button>
          </div>
        ) : (
          /* Fixed-track responsive grid: 1 col mobile, 2 col tablet, 3 col desktop.
             Cards flow left-to-right at uniform card width without stretching to fill empty tracks. */
          <div className="grid grid-cols-1 items-stretch gap-[24px] md:grid-cols-2 lg:grid-cols-3">
            {items.map((article) => (
              <article
                key={article.slug}
                className="flex h-full flex-col gap-[16px] rounded-[12px] border border-[#E4E2E3] bg-white p-[16px] shadow-sm"
              >
                {/* 16:9 Article Cover */}
                <Link
                  href={article.href}
                  className="relative block aspect-video w-full overflow-hidden rounded-[8px] border border-[#E4E2E3] bg-[#F4F4F5]"
                >
                  {article.coverImage ? (
                    <Image
                      src={article.coverImage}
                      alt={article.title}
                      fill
                      sizes="(min-width: 1024px) 380px, (min-width: 768px) 46vw, 100vw"
                      className="object-cover transition duration-300 hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#625D5E]">
                      <FileText
                        aria-hidden="true"
                        className="h-9 w-9 text-[#9CA3AF]"
                        strokeWidth={1.6}
                      />
                      <span className="text-[11px] font-bold uppercase leading-[16px] tracking-[0.75px] text-[#625D5E]">
                        ARTICLE COVER
                      </span>
                    </div>
                  )}
                </Link>

                {/* Middle text group */}
                <div className="flex flex-1 flex-col gap-[4px]">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-bold uppercase leading-[16px] tracking-[0.75px]">
                    <span className="text-[#BA0C2F]">{article.category}</span>
                    <span aria-hidden="true" className="text-[#CCC5C6]">
                      |
                    </span>
                    <time
                      dateTime={article.publishedAt}
                      className="text-[#625D5E]"
                    >
                      {formatArticleDate(article.publishedAt)}
                    </time>
                  </div>

                  <h3 className="text-[16px] font-bold leading-[22px] text-[#1E1B1C]">
                    <Link
                      href={article.href}
                      className="transition hover:text-[#6D1321]"
                    >
                      {article.title}
                    </Link>
                  </h3>

                  <p className="text-pretty text-[14px] font-normal leading-[20px] text-[#625D5E]">
                    {article.summary}
                  </p>
                </div>

                {/* Outlined pill Read Article button aligned at bottom */}
                <div className="mt-auto pt-[4px]">
                  <Link
                    href={article.href}
                    className="inline-flex items-center gap-[8px] rounded-full border border-[#BA0C2F] px-[16px] py-[8px] text-[13px] font-medium leading-[18px] text-[#BA0C2F] transition hover:bg-[#BA0C2F] hover:text-white"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-[14px] w-[14px] shrink-0" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Dynamic Pagination: hidden when published/filtered articles <= 9 */}
        {showPagination && (
          <nav
            aria-label="Article pagination"
            className="flex items-center justify-center gap-[8px] pt-[16px]"
          >
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="flex h-[36px] cursor-pointer items-center justify-center rounded-[6px] border border-[#E4E2E3] bg-white px-3 text-[13px] font-medium text-[#1E1B1C] transition hover:bg-[#F4F4F5] disabled:cursor-not-allowed disabled:bg-[#F4F4F5] disabled:text-[#625D5E]"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
              (pageNumber) => {
                const isCurrent = pageNumber === currentPage;
                return (
                  <button
                    key={pageNumber}
                    type="button"
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={() => setPage(pageNumber)}
                    className={`flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-[6px] text-[13px] transition ${
                      isCurrent
                        ? "bg-[#BA0C2F] font-semibold text-white"
                        : "border border-[#E4E2E3] bg-white font-medium text-[#1E1B1C] hover:bg-[#F4F4F5]"
                    }`}
                  >
                    {pageNumber}
                  </button>
                );
              }
            )}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="flex h-[36px] cursor-pointer items-center justify-center rounded-[6px] border border-[#E4E2E3] bg-white px-3 text-[13px] font-medium text-[#1E1B1C] transition hover:bg-[#F4F4F5] disabled:cursor-not-allowed disabled:bg-[#F4F4F5] disabled:text-[#625D5E]"
            >
              Next
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
