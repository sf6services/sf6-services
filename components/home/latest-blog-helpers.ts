import type { TechnicalArticleSummary } from "@/lib/technical-articles";

export const HOME_LATEST_BLOG_SLOTS = 4;

export interface HomeBlogPlaceholderConfig {
  id: string;
  image: string;
  alt: string;
}

export const HOME_BLOG_PLACEHOLDERS: readonly HomeBlogPlaceholderConfig[] = [
  {
    id: "home-blog-placeholder-1",
    image:
      "/images/services/home/latest-blog/06-latest-blog-01-placeholder-sf6-management.webp",
    alt: "Upcoming technical article on SF6 gas management",
  },
  {
    id: "home-blog-placeholder-2",
    image:
      "/images/services/home/latest-blog/06-latest-blog-02-placeholder-gis-basics.webp",
    alt: "Upcoming technical article on gas-insulated switchgear",
  },
  {
    id: "home-blog-placeholder-3",
    image:
      "/images/services/home/latest-blog/06-latest-blog-03-placeholder-sf6-leak-detection.webp",
    alt: "Upcoming technical article on SF6 leak detection",
  },
  {
    id: "home-blog-placeholder-4",
    image:
      "/images/services/home/latest-blog/06-latest-blog-04-placeholder-recovery-unit-maintenance.webp",
    alt: "Upcoming technical article on SF6 recovery equipment",
  },
];

export type HomeBlogSlot =
  | {
      kind: "article";
      id: string;
      category: string;
      title: string;
      image: string;
      alt: string;
      href: string;
      publishedAt: string;
    }
  | {
      kind: "placeholder";
      id: string;
      image: string;
      alt: string;
      label: "Coming soon";
    };

/**
 * Combines up to 4 real published articles (newest-first) with homepage-only
 * non-clickable "Coming soon" placeholder cards for any remaining slots.
 * Placeholders are strictly presentation-only for the Home page and never enter
 * the shared Technical Exchange article data source.
 */
export function buildHomeLatestBlogSlots(
  publishedArticles: readonly TechnicalArticleSummary[],
  placeholders: readonly HomeBlogPlaceholderConfig[] = HOME_BLOG_PLACEHOLDERS
): HomeBlogSlot[] {
  const realCount = Math.min(publishedArticles.length, HOME_LATEST_BLOG_SLOTS);
  const slots: HomeBlogSlot[] = [];

  for (let i = 0; i < realCount; i++) {
    const article = publishedArticles[i];
    const fallbackImage = placeholders[i]?.image ?? placeholders[0].image;
    slots.push({
      kind: "article",
      id: article.slug,
      category: article.category,
      title: article.title,
      image: article.coverImage || fallbackImage,
      alt: article.title,
      href: article.href,
      publishedAt: article.publishedAt,
    });
  }

  for (let i = realCount; i < HOME_LATEST_BLOG_SLOTS; i++) {
    const placeholder = placeholders[i] ?? placeholders[placeholders.length - 1];
    slots.push({
      kind: "placeholder",
      id: placeholder.id,
      image: placeholder.image,
      alt: placeholder.alt,
      label: "Coming soon",
    });
  }

  return slots;
}
