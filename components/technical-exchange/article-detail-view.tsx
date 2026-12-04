import Image from "next/image";
import Link from "@/components/i18n/link";
import { ArrowRight, FileText } from "lucide-react";
import type {
  TechnicalArticle,
  TechnicalArticleSummary,
} from "@/lib/technical-articles";
import { ArticleExchangeForm } from "./article-exchange-form";
import { LatestArticlesSidebarCard } from "./latest-articles-sidebar-card";

interface ArticleDetailViewProps {
  article: TechnicalArticle;
  latestArticles: readonly TechnicalArticleSummary[];
}

export function ArticleDetailView({
  article,
  latestArticles,
}: ArticleDetailViewProps) {
  return (
    <div className="font-commissioner flex min-h-[1024px] flex-col bg-[#F4F4F5] text-[#1E1B1C]">
      {/* ================================================================
          NO-IMAGE BURGUNDY HERO (Continuous #6D1321 directly below header)
      ================================================================ */}
      <section className="w-full bg-[#6D1321] text-white">
        <div className="mx-auto max-w-[1280px] px-[24px] pt-[32px] pb-[48px]">
          <div className="flex max-w-[896px] flex-col gap-[16px]">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-[8px] text-[13px] leading-[18px] text-[#F3DADC]"
            >
              <Link
                href="/"
                className="transition hover:text-white hover:underline"
              >
                Services
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/technical-exchange"
                className="transition hover:text-white hover:underline"
              >
                Technical Exchange
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-[#F3DADC]">
                {article.breadcrumbLabel}
              </span>
            </nav>

            <h1 className="font-display text-[32px] font-bold uppercase leading-[36px] tracking-tight text-white lg:text-[56px] lg:leading-[60px]">
              {article.title}
            </h1>
          </div>
        </div>
      </section>

      {/* ================================================================
          MAIN READING AREA (72% / 28% grid + full-width bottom Exchange card)
      ================================================================ */}
      <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-[48px] px-[24px] py-[48px]">
        <div className="grid grid-cols-1 items-stretch gap-[32px] lg:grid-cols-[minmax(0,72fr)_minmax(0,28fr)] xl:gap-[40px]">
          {/* LEFT COLUMN: White Article Card */}
          <article className="flex flex-col gap-[16px] rounded-[12px] border border-[#E4E2E3] bg-white p-[24px] sm:p-[32px] lg:p-[40px]">
            {/* 16:9 Article Cover (below Hero inside left column) */}
            {article.coverImage ? (
              <div className="relative mb-[8px] aspect-video w-full overflow-hidden rounded-[8px] border border-[#E4E2E3] bg-[#F4F4F5]">
                <Image
                  src={article.coverImage}
                  alt={article.coverAlt}
                  fill
                  priority
                  sizes="(min-width: 1280px) 780px, (min-width: 1024px) 66vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="mb-[8px] flex aspect-video w-full flex-col items-center justify-center gap-2.5 rounded-[8px] border border-[#E4E2E3] bg-[#F4F4F5] px-6 text-center text-[#625D5E]">
                <FileText
                  aria-hidden="true"
                  className="h-10 w-10 text-[#9CA3AF]"
                  strokeWidth={1.5}
                />
                <span className="text-[11px] font-bold uppercase leading-[16px] tracking-[0.75px] text-[#625D5E]">
                  ARTICLE COVER
                </span>
              </div>
            )}

            {/* Intro paragraphs */}
            {article.introParagraphs.map((paragraph, idx) => (
              <p
                key={`intro-${idx}`}
                className="text-pretty text-[16px] font-normal leading-[26px] text-[#1E1B1C]"
              >
                {paragraph}
              </p>
            ))}

            {/* Body sections */}
            {article.sections.map((section) => (
              <section
                key={section.heading}
                className="flex flex-col gap-[8px] pt-[24px]"
              >
                <h2 className="mb-[4px] font-display text-[24px] font-bold uppercase leading-[30px] text-[#6D1321]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p
                    key={`${section.heading}-p-${idx}`}
                    className="text-pretty text-[16px] font-normal leading-[26px] text-[#1E1B1C]"
                  >
                    {p}
                  </p>
                ))}
                {section.subsections?.map((sub) => (
                  <div
                    key={sub.heading}
                    className="mt-[12px] flex flex-col gap-[8px]"
                  >
                    <h3 className="text-[18px] font-bold leading-[24px] text-[#1E1B1C]">
                      {sub.heading}
                    </h3>
                    {sub.paragraphs.map((sp, sIdx) => (
                      <p
                        key={`${sub.heading}-p-${sIdx}`}
                        className="text-pretty text-[16px] font-normal leading-[26px] text-[#1E1B1C]"
                      >
                        {sp}
                      </p>
                    ))}
                  </div>
                ))}
              </section>
            ))}

            {/* Comparison Table Section (13 rows, 3 columns) */}
            <section className="flex flex-col gap-[8px] pt-[24px]">
              <h2 className="mb-[4px] font-display text-[24px] font-bold uppercase leading-[30px] text-[#6D1321]">
                {article.comparisonSection.heading}
              </h2>
              <p className="text-pretty text-[16px] font-normal leading-[26px] text-[#1E1B1C]">
                {article.comparisonSection.intro}
              </p>

              <div className="my-[16px] overflow-x-auto rounded-[12px] border border-[#E4E2E3]">
                <table className="w-full min-w-[680px] border-collapse text-left lg:min-w-0">
                  <thead>
                    <tr className="border-b border-[#E4E2E3] bg-[#F4F4F5]">
                      <th
                        scope="col"
                        className="w-[28%] px-[16px] py-[8px] text-[11px] font-bold uppercase leading-[16px] tracking-[0.06em] text-[#625D5E]"
                      >
                        What to Compare
                      </th>
                      <th
                        scope="col"
                        className="w-[36%] px-[16px] py-[8px] text-[11px] font-bold uppercase leading-[16px] tracking-[0.06em] text-[#625D5E]"
                      >
                        What to Look For
                      </th>
                      <th
                        scope="col"
                        className="w-[36%] px-[16px] py-[8px] text-[11px] font-bold uppercase leading-[16px] tracking-[0.06em] text-[#625D5E]"
                      >
                        Why It Matters in Utility Maintenance
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4E2E3]">
                    {article.comparisonSection.rows.map((row) => (
                      <tr key={row.compare}>
                        <td className="w-[28%] px-[16px] py-[10px] align-top text-[14px] font-semibold leading-[20px] text-[#1E1B1C]">
                          {row.compare}
                        </td>
                        <td className="px-[16px] py-[10px] align-top text-[14px] font-normal leading-[20px] text-[#1E1B1C]">
                          {row.lookFor}
                        </td>
                        <td className="px-[16px] py-[10px] align-top text-[14px] font-normal leading-[20px] text-[#625D5E]">
                          {row.whyItMatters}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {article.comparisonSection.closingParagraphs.map((p, idx) => (
                <p
                  key={`closing-${idx}`}
                  className="text-pretty text-[16px] font-normal leading-[26px] text-[#1E1B1C]"
                >
                  {p}
                </p>
              ))}
            </section>

            {/* FAQ Section (4 static cards in 2-col grid on md+) */}
            <section className="mt-[16px] border-t border-[#E4E2E3] pt-[32px]">
              <h2 className="mb-[16px] font-display text-[24px] font-bold uppercase leading-[30px] text-[#6D1321]">
                FAQ
              </h2>
              <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
                {article.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="flex flex-col gap-[8px] rounded-[12px] border border-[#E4E2E3] bg-[#F4F4F5] p-[24px]"
                  >
                    <h3 className="text-[16px] font-bold leading-[22px] text-[#1E1B1C]">
                      {faq.question}
                    </h3>
                    <p className="text-[14px] font-normal leading-[22.75px] text-[#625D5E]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Closing Contact Line (exact article mailto) */}
            <p className="mt-[16px] border-t border-[#E4E2E3] pt-[20px] text-[14px] font-normal leading-[22px] text-[#625D5E]">
              {article.closingContact.prefix}{" "}
              <a
                href={`mailto:${article.closingContact.email}`}
                className="font-medium text-[#BA0C2F] underline underline-offset-2 transition hover:text-[#960925]"
              >
                {article.closingContact.email}
              </a>
              .
            </p>
          </article>

          {/* RIGHT COLUMN: Sidebar (Related Products + Sticky Stack) */}
          <aside className="flex flex-col gap-[16px]">
            {/* A. Related Products (outside sticky wrapper) */}
            <div className="flex flex-col gap-[12px]">
              <h2 className="font-display text-[20px] font-bold uppercase leading-[26px] text-[#6D1321]">
                Related Products
              </h2>

              <div className="grid grid-cols-1 gap-[8px] sm:grid-cols-2 lg:grid-cols-1">
                {article.relatedProducts.map((prod) => (
                  <div
                    key={prod.model}
                    className="flex flex-col gap-[8px] rounded-[12px] border border-[#E4E2E3] bg-white p-[14px]"
                  >
                    <Link
                      href={prod.href}
                      className="relative flex h-[140px] w-full items-center justify-center overflow-hidden rounded-[8px] border border-[#E4E2E3] bg-[#F4F4F5] p-[8px]"
                    >
                      <Image
                        src={prod.image}
                        alt={prod.title}
                        fill
                        sizes="300px"
                        className="bg-transparent object-contain p-2 transition duration-300 hover:scale-105"
                      />
                    </Link>

                    <Link
                      href={prod.href}
                      className="text-[14px] font-semibold leading-[19.25px] text-[#1E1B1C] transition hover:text-[#BA0C2F]"
                    >
                      {prod.title}
                    </Link>

                    <p className="line-clamp-2 text-[13px] font-normal leading-[18px] text-[#625D5E]">
                      {prod.summary}
                    </p>

                    <Link
                      href={prod.href}
                      className="inline-flex items-center gap-1 text-[11px] font-bold uppercase leading-[16px] tracking-[0.04em] text-[#BA0C2F] transition hover:text-[#960925] hover:underline"
                    >
                      <span>View Product</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* B. Sticky Sidebar Stack (lg+: sticky top-96px) */}
            <div className="flex flex-col gap-[16px] lg:sticky lg:top-[96px]">
              {/* 1. Inquiry CTA Card */}
              <div className="flex flex-col gap-[10px] rounded-[12px] bg-[#6D1321] p-[16px] text-white">
                <h3 className="font-display text-[20px] font-bold leading-[24px] text-white">
                  {article.ctaCard.heading}
                </h3>
                <p className="text-[13px] font-normal leading-[19px] text-[#F3DADC]">
                  {article.ctaCard.description}
                </p>
                <a
                  href="#exchange-message-form"
                  className="mt-1 flex w-full items-center justify-center gap-2 rounded-[6px] bg-[#BA0C2F] py-[8px] text-[13px] font-medium uppercase leading-[18px] tracking-[0.04em] text-white transition hover:bg-[#960925]"
                >
                  <span>CONTACT US</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* 2. Technical Resources Card */}
              <div className="rounded-[12px] border border-[#E4E2E3] bg-white p-[16px]">
                <h3 className="mb-[6px] font-display text-[18px] font-bold uppercase leading-[24px] text-[#6D1321]">
                  Technical Resources
                </h3>
                <ul className="divide-y divide-[#E4E2E3]">
                  {article.technicalResources.map((res) => (
                    <li key={res.title} className="py-[10px] first:pt-[6px] last:pb-[2px]">
                      <a
                        href={res.href}
                        className="block text-[13px] font-medium leading-[18px] text-[#1E1B1C] transition hover:text-[#BA0C2F]"
                      >
                        {res.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3. Shared Dynamic Latest Articles Card (real published articles, max 4) */}
              <LatestArticlesSidebarCard
                articles={latestArticles}
                currentSlug={article.slug}
              />
            </div>
          </aside>
        </div>

        {/* ============================================================
            BOTTOM FULL-WIDTH TECHNICAL EXCHANGE CARD
        ============================================================ */}
        <section
          id="exchange-message-form"
          className="flex flex-col gap-[24px] rounded-[12px] border border-[#E4E2E3] bg-white p-[24px] sm:p-[32px]"
        >
          <div>
            <h2 className="font-display text-[28px] font-bold leading-[34px] text-[#6D1321] lg:text-[36px] lg:leading-[42px]">
              Technical Exchange
            </h2>
            <p className="mt-[4px] text-[14px] font-normal leading-[20px] text-[#625D5E]">
              Share a question or suggestion about this topic.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-[32px] lg:grid-cols-12">
            {/* Left 7 cols: Message form */}
            <div className="lg:col-span-7">
              <ArticleExchangeForm />
            </div>

            {/* Right 5 cols: Explore the equipment panel */}
            <div className="flex flex-col gap-[8px] rounded-[12px] border border-[#E4E2E3] bg-[#F4F4F5] p-[24px] lg:col-span-5">
              <h3 className="font-display text-[20px] font-bold uppercase leading-[26px] text-[#6D1321]">
                Explore the equipment
              </h3>
              <p className="text-[14px] font-normal leading-[20px] text-[#625D5E]">
                {article.exploreEquipment.description}
              </p>
              <div className="mt-[8px]">
                <Link
                  href={article.exploreEquipment.href}
                  className="inline-flex items-center gap-2 rounded-[6px] border border-[#BA0C2F] bg-white px-[24px] py-[8px] text-[13px] font-medium uppercase leading-[18px] tracking-[0.04em] text-[#BA0C2F] transition hover:bg-[#BA0C2F] hover:text-white"
                >
                  <span>VIEW RELATED EQUIPMENT</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
