import Link from "@/components/i18n/link";
import { ArrowRight } from "lucide-react";
import type { EquipmentProduct } from "@/lib/equipment-products";
import { ProductGallery } from "./product-gallery";
import { BrochureDownloadButton } from "./brochure-download-button";

interface ProductDetailViewProps {
  product: EquipmentProduct;
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const inquiryHref = `/get-service?product=${encodeURIComponent(
    `${product.model} ${product.name}`
  )}&source=${encodeURIComponent(`/equipment/${product.slug}`)}`;

  return (
    <div className="font-commissioner bg-white text-[#1E1B1C]">
      <div className="mx-auto max-w-[1280px] px-6 py-8">
        {/* Breadcrumb: Services / Equipment / Category / MODEL */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-[13px] leading-[18px] text-[#625D5E]"
        >
          <Link href="/" className="transition hover:text-[#6D1321] hover:underline">
            Services
          </Link>
          <span aria-hidden="true" className="text-[#CCC5C6]">
            /
          </span>
          <Link
            href="/equipment"
            className="transition hover:text-[#6D1321] hover:underline"
          >
            Equipment
          </Link>
          <span aria-hidden="true" className="text-[#CCC5C6]">
            /
          </span>
          <Link
            href={`/equipment?category=${encodeURIComponent(product.categorySlug)}`}
            className="transition hover:text-[#6D1321] hover:underline"
          >
            {product.category}
          </Link>
          <span aria-hidden="true" className="text-[#CCC5C6]">
            /
          </span>
          <span
            aria-current="page"
            className="text-[14px] font-semibold leading-[20px] text-[#1E1B1C]"
          >
            {product.model}
          </span>
        </nav>

        {/* ============================================================
            SECTION 1: TWO-COLUMN PRODUCT INTRO (Gallery + Summary)
        ============================================================ */}
        <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left 6 cols: Product Gallery */}
          <div className="lg:col-span-6">
            <ProductGallery images={product.images} model={product.model} />
          </div>

          {/* Right 6 cols: Product Info */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div>
              {product.tag && (
                <p className="text-[13px] font-medium uppercase leading-[18px] tracking-[0.04em] text-[#BA0C2F]">
                  {product.tag}
                </p>
              )}
              <h1 className="mt-1 font-display text-[32px] font-bold leading-[36px] text-[#6D1321] lg:text-[36px] lg:leading-[42px]">
                {product.model}
              </h1>
              <p className="mt-1 text-[16px] font-bold leading-[22px] text-[#1E1B1C]">
                {product.name}
              </p>
              <p className="mt-2 text-[14px] font-normal leading-[20px] text-[#625D5E]">
                {product.summary}
              </p>
            </div>

            {/* Key Specifications summary table */}
            {product.keySpecifications.length > 0 && (
              <div>
                <h2 className="mb-2 text-[11px] font-bold uppercase leading-[16px] tracking-[0.75px] text-[#625D5E]">
                  KEY SPECIFICATIONS
                </h2>
                <div className="divide-y divide-[#E4E2E3] rounded-[8px] border border-[#E4E2E3] bg-[#F4F4F5]">
                  {product.keySpecifications.map((spec) => (
                    <div
                      key={`${spec.name}-${spec.value}`}
                      className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-2"
                    >
                      <span className="text-[13px] font-normal leading-[18px] text-[#625D5E]">
                        {spec.name}
                      </span>
                      <span className="text-right text-[14px] font-semibold leading-[20px] text-[#1E1B1C]">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Primary Inquiry CTA + Data Sheet Download */}
            <div className="flex flex-wrap items-start gap-3">
              <Link
                href={inquiryHref}
                className="inline-flex items-center justify-center gap-2 rounded-[6px] border border-[#BA0C2F] bg-[#BA0C2F] px-8 py-[15px] text-[14px] font-semibold leading-[20px] text-white transition hover:border-[#960925] hover:bg-[#960925]"
              >
                <span>Enquire About {product.model}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>

              <BrochureDownloadButton
                model={product.model}
                brochureUrl={product.brochureUrl}
                brochureFileName={product.brochureFileName}
              />
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 2: PRODUCT OVERVIEW + APPLICATIONS SIDEBAR
        ============================================================ */}
        <section className="mt-12 border-t border-[#E4E2E3] pt-12">
          <h2 className="font-display text-[28px] font-bold uppercase leading-[34px] tracking-[-0.25px] text-[#6D1321] lg:text-[36px] lg:leading-[42px]">
            PRODUCT OVERVIEW
          </h2>

          <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left 8 cols: Overview narrative */}
            <div className="space-y-4 lg:col-span-8">
              {product.overview.map((block, idx) =>
                block.type === "heading" ? (
                  <h3
                    key={`${idx}-${block.text}`}
                    className="pt-1 text-[16px] font-bold leading-[22px] text-[#1E1B1C]"
                  >
                    {block.text}
                  </h3>
                ) : (
                  <p
                    key={`${idx}-${block.text.slice(0, 24)}`}
                    className={
                      idx === 0
                        ? "text-[16px] font-normal leading-[24px] text-[#1E1B1C]"
                        : "text-[14px] font-normal leading-[20px] text-[#625D5E]"
                    }
                  >
                    {block.text}
                  </p>
                )
              )}
            </div>

            {/* Right 4 cols: Applications sidebar */}
            {product.applications.length > 0 && (
              <aside className="rounded-[12px] border border-[#E4E2E3] bg-[#F4F4F5] p-6 lg:col-span-4">
                <h3 className="mb-4 font-display text-[20px] font-bold uppercase leading-[26px] tracking-[0.25px] text-[#6D1321]">
                  APPLICATIONS
                </h3>
                <ul className="space-y-2">
                  {product.applications.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[14px] font-normal leading-[20px] text-[#1E1B1C]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#BA0C2F]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </section>

        {/* ============================================================
            SECTION 3: KEY FEATURES (2-column cards on md+)
        ============================================================ */}
        {product.features.length > 0 && (
          <section className="mt-12 border-t border-[#E4E2E3] pt-12">
            <h2 className="font-display text-[28px] font-bold uppercase leading-[34px] tracking-[-0.25px] text-[#6D1321] lg:text-[36px] lg:leading-[42px]">
              KEY FEATURES
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {product.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-2.5 rounded-[12px] border border-[#E4E2E3] bg-[#F4F4F5] p-6"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[6px] h-[8px] w-[8px] shrink-0 rounded-full bg-[#BA0C2F]"
                  />
                  <p className="text-[14px] font-normal leading-[20px] text-[#1E1B1C]">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ============================================================
            SECTION 4: TECHNICAL SPECIFICATIONS (Grouped tables)
        ============================================================ */}
        {product.specificationGroups.length > 0 && (
          <section className="mt-12 border-t border-[#E4E2E3] pt-12">
            <h2 className="font-display text-[28px] font-bold uppercase leading-[34px] tracking-[-0.25px] text-[#6D1321] lg:text-[36px] lg:leading-[42px]">
              TECHNICAL SPECIFICATIONS
            </h2>

            <div className="mt-8 space-y-8">
              {product.specificationGroups.map((group) => {
                const isTwoCol = group.headers.length === 2;
                return (
                  <div key={group.title}>
                    <h3 className="mb-2 font-display text-[20px] font-bold uppercase leading-[26px] tracking-[0.25px] text-[#1E1B1C]">
                      {group.title}
                    </h3>

                    <div className="overflow-x-auto rounded-[12px] border border-[#E4E2E3] bg-white">
                      <table className="w-full border-collapse text-left">
                        <thead>
                          <tr className="border-b border-[#E4E2E3] bg-[#F4F4F5]">
                            {group.headers.map((header) => (
                              <th
                                key={header}
                                scope="col"
                                className={`${
                                  isTwoCol ? "w-1/2 px-6 py-2" : "px-5 py-2.5 whitespace-nowrap"
                                } text-[11px] font-bold uppercase leading-[16px] tracking-[0.75px] text-[#625D5E]`}
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E4E2E3]">
                          {group.rows.map((row, rowIdx) => (
                            <tr key={`${group.title}-${rowIdx}`}>
                              {row.map((cell, cellIdx) => (
                                <td
                                  key={`${group.title}-${rowIdx}-${cellIdx}`}
                                  className={`align-top text-[14px] leading-[20px] ${
                                    isTwoCol
                                      ? cellIdx === 0
                                        ? "w-1/2 px-6 py-4 font-normal text-[#625D5E]"
                                        : "w-1/2 px-6 py-4 font-semibold text-[#1E1B1C]"
                                      : cellIdx === 0
                                        ? "px-5 py-3.5 font-semibold text-[#1E1B1C] whitespace-nowrap"
                                        : "px-5 py-3.5 font-normal text-[#1E1B1C]"
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}

              {product.specificationNotes.length > 0 && (
                <div className="rounded-[8px] border border-[#E4E2E3] bg-[#F4F4F5] px-5 py-4 text-[13px] leading-[18px] text-[#625D5E]">
                  {product.specificationNotes.map((note) => (
                    <p key={note}>{note}</p>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ============================================================
            SECTION 5: FREQUENTLY ASKED QUESTIONS (Static 2-col cards)
        ============================================================ */}
        {product.faqs.length > 0 && (
          <section className="mt-12 border-t border-[#E4E2E3] pt-12 pb-6">
            <h2 className="font-display text-[28px] font-bold uppercase leading-[34px] tracking-[-0.25px] text-[#6D1321] lg:text-[36px] lg:leading-[42px]">
              FREQUENTLY ASKED QUESTIONS
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {product.faqs.map((faq) => (
                <article
                  key={faq.question}
                  className="flex flex-col gap-2 rounded-[12px] border border-[#E4E2E3] bg-[#F4F4F5] p-6"
                >
                  <h3 className="text-[16px] font-bold leading-[22px] text-[#1E1B1C]">
                    {faq.question}
                  </h3>
                  <p className="text-[14px] font-normal leading-[20px] text-[#625D5E]">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
