import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/components/i18n/link";
import Image from "next/image";
import { siteConfig } from "@/site.config";
import {
  formatArticleDate,
  getAllTechnicalArticleSlugs,
  getTechnicalArticleBySlug,
  isArticlePublishedNow,
} from "@/lib/technical-articles";
import { getLatestPublishedTechnicalArticles } from "@/lib/technical-exchange-feed";
import { getPostBySlug } from "@/lib/wordpress";
import { stripHtml, truncateHtml } from "@/lib/metadata";
import { ArticleDetailView } from "@/components/technical-exchange/article-detail-view";
import { ArticleExchangeForm } from "@/components/technical-exchange/article-exchange-form";
import { LatestArticlesSidebarCard } from "@/components/technical-exchange/latest-articles-sidebar-card";

export function generateStaticParams() {
  return getAllTechnicalArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const localArticle = getTechnicalArticleBySlug(slug);
  if (localArticle) {
    return {
      title: `Article Detail — ${localArticle.breadcrumbLabel}`,
      description: localArticle.summary,
      alternates: {
        canonical: `${siteConfig.site_domain}/technical-exchange/${localArticle.slug}`,
      },
    };
  }

  if (process.env.WORDPRESS_URL) {
    try {
      const wpPost = await getPostBySlug(slug);
      if (wpPost && wpPost.status === "publish") {
        const title = stripHtml(wpPost.title.rendered);
        const description = truncateHtml(
          wpPost.excerpt.rendered || wpPost.content.rendered,
          28
        );
        return {
          title: `Article Detail — ${title}`,
          description,
          alternates: {
            canonical: `${siteConfig.site_domain}/technical-exchange/${wpPost.slug}`,
          },
        };
      }
    } catch {
      // Fall through to not found
    }
  }

  return { title: "Article Not Found" };
}

export default async function TechnicalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const now = new Date();
  const localArticle = getTechnicalArticleBySlug(slug, now);

  if (localArticle) {
    const latestArticles = await getLatestPublishedTechnicalArticles(4, now);
    return (
      <ArticleDetailView
        article={localArticle}
        latestArticles={latestArticles}
      />
    );
  }

  // Automatic WordPress CMS article rendering when WORDPRESS_URL is configured
  if (process.env.WORDPRESS_URL) {
    try {
      const wpPost = await getPostBySlug(slug);
      const rawDate = wpPost?.date_gmt
        ? /[zZ]|[+-]\d{2}:?\d{2}$/.test(wpPost.date_gmt)
          ? wpPost.date_gmt
          : `${wpPost.date_gmt}Z`
        : wpPost?.date || "";

      if (
        wpPost &&
        wpPost.status === "publish" &&
        isArticlePublishedNow(
          { status: "published", publishedAt: rawDate },
          now
        )
      ) {
        const latestArticles = await getLatestPublishedTechnicalArticles(
          4,
          now
        );
        const title = stripHtml(wpPost.title.rendered);
        const embedded = wpPost._embedded as
          | { "wp:featuredmedia"?: Array<{ source_url?: string }> }
          | undefined;
        const coverUrl = embedded?.["wp:featuredmedia"]?.[0]?.source_url;

        return (
          <div className="font-commissioner flex flex-col bg-[#F4F4F5] text-[#1E1B1C]">
            <section className="w-full bg-[#6D1321] text-white">
              <div className="mx-auto max-w-[1280px] px-[24px] pt-[32px] pb-[48px]">
                <div className="flex max-w-[896px] flex-col gap-[16px]">
                  <nav
                    aria-label="Breadcrumb"
                    className="flex flex-wrap items-center gap-[8px] text-[13px] leading-[18px] text-[#F3DADC]"
                  >
                    <Link href="/" className="hover:text-white hover:underline">
                      Services
                    </Link>
                    <span aria-hidden="true">/</span>
                    <Link
                      href="/technical-exchange"
                      className="hover:text-white hover:underline"
                    >
                      Technical Exchange
                    </Link>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page" className="text-[#F3DADC]">
                      {title}
                    </span>
                  </nav>
                  <h1 className="font-display text-[32px] font-bold uppercase leading-[36px] tracking-tight text-white lg:text-[56px] lg:leading-[60px]">
                    {title}
                  </h1>
                  <p className="text-[13px] text-[#F3DADC]">
                    {formatArticleDate(rawDate)}
                  </p>
                </div>
              </div>
            </section>

            <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[48px] px-[24px] py-[48px]">
              <div className="grid grid-cols-1 items-start gap-[32px] lg:grid-cols-[minmax(0,1fr)_316px]">
                <article className="min-w-0 rounded-[12px] border border-[#E4E2E3] bg-white p-[24px] sm:p-[32px] lg:p-[40px]">
                  {coverUrl && (
                    <div className="relative mb-6 aspect-video w-full overflow-hidden rounded-[8px] border border-[#E4E2E3]">
                      <Image
                        src={coverUrl}
                        alt={title}
                        fill
                        sizes="(min-width: 1024px) 840px, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div
                    className="prose prose-slate max-w-none prose-headings:font-display prose-headings:uppercase prose-headings:text-[#6D1321]"
                    dangerouslySetInnerHTML={{ __html: wpPost.content.rendered }}
                  />
                </article>

                <aside className="flex flex-col gap-[16px] lg:sticky lg:top-[96px]">
                  <LatestArticlesSidebarCard
                    articles={latestArticles}
                    currentSlug={wpPost.slug}
                  />
                </aside>
              </div>

              <section
                id="exchange-message-form"
                className="flex flex-col gap-[24px] rounded-[12px] border border-[#E4E2E3] bg-white p-[24px] sm:p-[32px]"
              >
                <div>
                  <h2 className="font-display text-[28px] font-bold leading-[34px] text-[#6D1321] lg:text-[36px] lg:leading-[42px]">
                    Technical Exchange
                  </h2>
                  <p className="mt-[4px] text-[14px] leading-[20px] text-[#625D5E]">
                    Share a question or suggestion about this topic.
                  </p>
                </div>
                <ArticleExchangeForm />
              </section>
            </div>
          </div>
        );
      }
    } catch {
      // Fall through to notFound
    }
  }

  notFound();
}
