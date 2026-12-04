import Image from "next/image";
import Link from "@/components/i18n/link";
import { FileText } from "lucide-react";
import {
  formatArticleDate,
  LATEST_ARTICLES_LIMIT,
  type TechnicalArticleSummary,
} from "@/lib/technical-articles";

interface LatestArticlesSidebarCardProps {
  articles: readonly TechnicalArticleSummary[];
  currentSlug?: string;
}

/**
 * Shared "LATEST ARTICLES" sidebar card used across all Technical Exchange article detail pages.
 * - Renders only real, published articles passed from the unified article feed (up to 4).
 * - Naturally sizes height to the actual item count (no reserved empty slots).
 * - Hides the entire module when there are zero published articles.
 */
export function LatestArticlesSidebarCard({
  articles,
  currentSlug,
}: LatestArticlesSidebarCardProps) {
  const visibleArticles = articles.slice(0, LATEST_ARTICLES_LIMIT);

  if (visibleArticles.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Latest articles"
      className="rounded-[12px] border border-[#E4E2E3] bg-white p-[16px]"
    >
      <h3 className="mb-[8px] font-display text-[18px] font-bold uppercase leading-[24px] text-[#6D1321]">
        Latest Articles
      </h3>
      <ul className="divide-y divide-[#E4E2E3]">
        {visibleArticles.map((item) => {
          const isCurrent =
            currentSlug !== undefined &&
            item.slug.trim().toLowerCase() === currentSlug.trim().toLowerCase();

          return (
            <li
              key={item.slug}
              className="py-[10px] first:pt-[4px] last:pb-[2px]"
            >
              <Link
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className="group block"
              >
                <div className="flex items-start gap-[10px]">
                  <div className="relative flex h-[40px] w-[56px] shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-[#E4E2E3] bg-[#F4F4F5] text-[#9CA3AF]">
                    {item.coverImage ? (
                      <Image
                        src={item.coverImage}
                        alt={item.title}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    ) : (
                      <FileText className="h-4 w-4" strokeWidth={1.6} />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold leading-[17px] text-[#1E1B1C] transition group-hover:text-[#BA0C2F]">
                      {item.title}
                    </p>
                    <time
                      dateTime={item.publishedAt}
                      className="mt-[2px] block text-[11px] leading-[15px] text-[#625D5E]"
                    >
                      {formatArticleDate(item.publishedAt)}
                    </time>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
