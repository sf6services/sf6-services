"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "@/components/i18n/link";
import { ArrowRight, Search } from "lucide-react";
import type {
  EquipmentCategory,
  EquipmentProduct,
} from "@/lib/equipment-products";

interface EquipmentCatalogClientProps {
  products: EquipmentProduct[];
  categories: readonly EquipmentCategory[];
  initialCategorySlug?: string;
  initialQuery?: string;
}

const ITEMS_PER_PAGE = 6;

export function EquipmentCatalogClient({
  products,
  categories,
  initialCategorySlug = "",
  initialQuery = "",
}: EquipmentCatalogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategorySlug);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [page, setPage] = useState(1);

  const activeCategoryLabel =
    categories.find((c) => c.slug === selectedCategory)?.label ?? "";

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((product) => {
      if (selectedCategory && product.categorySlug !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        product.model,
        product.name,
        product.category,
        product.tag,
        product.summary,
        ...product.keySpecifications.map((k) => `${k.name} ${k.value}`),
        ...product.features,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    // When filtering a specific category, display products in the exact order
    // listed in Equipment-Product-Categories.txt. For "All equipment", keep
    // the curated 6-per-page catalog order starting with Page 1's 6 featured units.
    if (selectedCategory) {
      return [...list].sort((a, b) => a.categoryOrder - b.categoryOrder);
    }
    return list;
  }, [products, selectedCategory, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(page, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    setPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setPage(1);
  };

  return (
    <section className="bg-[#FCFDFD] py-10 text-[#1E1B1C] lg:py-12">
      <div className="mx-auto max-w-[1240px] px-6">
        {/* Heading + subtitle */}
        <div>
          <h2 className="font-display text-[32px] font-bold uppercase leading-[1.12] tracking-[0.01em] text-[#6D1321] lg:text-[38px]">
            FIND EQUIPMENT FOR YOUR WORK.
          </h2>
          <p className="mt-1.5 text-[15px] font-normal leading-[22px] text-[#4B5563]">
            Choose a task to explore the equipment.
          </p>
        </div>

        {/* Full-width 7-item category bar (All equipment + 6 official task categories) */}
        <div
          role="tablist"
          aria-label="Equipment categories"
          className="mt-6 grid grid-cols-2 gap-1 rounded-[4px] border border-[#E5E7EB] bg-[#F3F4F6] p-1 sm:grid-cols-4 lg:grid-cols-7"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === ""}
            onClick={() => handleCategoryChange("")}
            className={`cursor-pointer rounded-[4px] px-3 py-3 text-center text-[13px] font-bold leading-[18px] transition ${
              selectedCategory === ""
                ? "bg-[#9E0B22] text-white shadow-xs"
                : "bg-transparent text-[#374151] hover:bg-white/70 hover:text-[#6D1321]"
            }`}
          >
            All equipment
          </button>

          {categories.map((cat) => {
            const isActive = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(cat.slug)}
                className={`cursor-pointer rounded-[4px] px-3 py-3 text-center text-[13px] font-bold leading-[18px] transition ${
                  isActive
                    ? "bg-[#9E0B22] text-white shadow-xs"
                    : "bg-transparent text-[#374151] hover:bg-white/70 hover:text-[#6D1321]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Overview title + Search box + bottom divider */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-b border-[#E5E7EB] pb-4 sm:flex-row sm:items-center">
          <div className="flex items-baseline gap-3">
            <h3 className="font-display text-[26px] font-bold leading-[32px] text-[#6D1321] lg:text-[28px]">
              {activeCategoryLabel || "Equipment overview"}
            </h3>
            <span className="text-[13px] font-medium text-[#6B7280]">
              ({filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "model" : "models"})
            </span>
          </div>

          <div className="relative w-full sm:w-[290px]">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search equipment..."
              aria-label="Search equipment"
              className="w-full rounded-[4px] border border-[#D1D5DB] bg-white py-2 pr-3 pl-9 text-[13px] leading-[18px] text-[#1E1B1C] placeholder:text-[#9CA3AF] outline-none transition focus:border-[#BA0C2F] focus:ring-1 focus:ring-[#BA0C2F]"
            />
          </div>
        </div>

        {/* 3-column x 2-row Product Grid */}
        {paginatedProducts.length === 0 ? (
          <div className="my-12 rounded-[8px] border border-[#E5E7EB] bg-[#F9FAFB] p-12 text-center">
            <p className="text-[16px] font-bold text-[#1E1B1C]">
              No matching equipment found.
            </p>
            <p className="mt-2 text-[14px] text-[#625D5E]">
              Try clearing your search term or selecting another task category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("");
                setSearchQuery("");
                setPage(1);
              }}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-[#BA0C2F] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#960925]"
            >
              Show All Equipment
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {paginatedProducts.map((product) => {
              const topThreeSpecs = product.keySpecifications.slice(0, 3);
              const topTwoFeatures = product.features.slice(0, 2);

              return (
                <article
                  key={product.slug}
                  className="flex h-full flex-col rounded-[6px] border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition hover:border-[#D1D5DB] hover:shadow-md"
                >
                  {/* Product image box */}
                  <Link
                    href={`/equipment/${product.slug}`}
                    className="relative flex h-[200px] w-full items-center justify-center overflow-hidden rounded-[4px] bg-[#F3F4F6] p-4"
                  >
                    {(product.cardImage || product.images[0]) && (
                      <Image
                        src={product.cardImage || product.images[0].src}
                        alt={product.images[0]?.alt || `${product.model} ${product.name}`}
                        fill
                        sizes="(min-width: 1024px) 360px, (min-width: 768px) 46vw, 100vw"
                        className="bg-transparent object-contain p-4 transition duration-300 hover:scale-105"
                      />
                    )}
                  </Link>

                  {/* Model + Product Name + 2-line Description */}
                  <div className="mt-4">
                    <Link
                      href={`/equipment/${product.slug}`}
                      className="inline-block font-display text-[24px] font-bold leading-[1.15] text-[#111827] transition hover:text-[#BA0C2F]"
                    >
                      {product.model}
                    </Link>
                    <p className="mt-0.5 text-[13px] font-bold leading-[18px] text-[#1E1B1C]">
                      {product.name}
                    </p>
                    <p className="mt-1.5 line-clamp-2 min-h-[38px] text-[12.5px] leading-[19px] text-[#625D5E]">
                      {product.summary}
                    </p>
                  </div>

                  {/* KEY SPECIFICATIONS (3 rows, alternating surface) */}
                  <div className="mt-4">
                    <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[#4B5563]">
                      KEY SPECIFICATIONS
                    </p>
                    <div className="overflow-hidden rounded-[4px] border border-[#E5E7EB] divide-y divide-[#E5E7EB]">
                      {topThreeSpecs.map((spec, idx) => (
                        <div
                          key={`${product.slug}-spec-${idx}`}
                          className={`flex items-baseline justify-between gap-3 px-3 py-1.5 text-[12px] leading-[17px] ${
                            idx % 2 === 0 ? "bg-[#F9FAFB]" : "bg-white"
                          }`}
                        >
                          <span className="shrink-0 text-[#625D5E]">
                            {spec.name}
                          </span>
                          <span className="text-right font-bold text-[#1E1B1C]">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* KEY FEATURES (2 clean non-overlapping items with red dots) */}
                  <div className="mt-4 flex-1">
                    <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[#4B5563]">
                      KEY FEATURES
                    </p>
                    <ul className="space-y-1.5 rounded-[4px] border border-[#F0EFEF] bg-[#F9FAFB] px-3 py-2.5">
                      {topTwoFeatures.map((feature, idx) => (
                        <li
                          key={`${product.slug}-feat-${idx}`}
                          className="flex items-start gap-2 text-[12px] leading-[17px] text-[#374151]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[6px] h-[5px] w-[5px] shrink-0 rounded-full bg-[#BA0C2F]"
                          />
                          <span className="line-clamp-2">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Aligned bottom CTA button */}
                  <div className="mt-4 pt-1">
                    <Link
                      href={`/equipment/${product.slug}`}
                      className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#BA0C2F] px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#960925]"
                    >
                      <span>View details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Centered Pagination (Previous / 1 2 3 4 / Next) */}
        {totalPages > 1 && (
          <nav
            aria-label="Equipment pagination"
            className="mt-10 mb-4 flex items-center justify-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              className="cursor-pointer rounded-[4px] border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#374151] transition hover:border-[#BA0C2F] hover:text-[#BA0C2F] disabled:cursor-not-allowed disabled:bg-[#F9FAFB] disabled:text-[#9CA3AF]"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (pageNum) => {
                const isCurrent = pageNum === safePage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setPage(pageNum)}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`min-w-[34px] cursor-pointer rounded-[4px] border px-2.5 py-1.5 text-[13px] font-semibold transition ${
                      isCurrent
                        ? "border-[#BA0C2F] bg-[#BA0C2F] text-white"
                        : "border-[#E5E7EB] bg-white text-[#374151] hover:border-[#BA0C2F] hover:text-[#BA0C2F]"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              }
            )}

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              className="cursor-pointer rounded-[4px] border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#374151] transition hover:border-[#BA0C2F] hover:text-[#BA0C2F] disabled:cursor-not-allowed disabled:bg-[#F9FAFB] disabled:text-[#9CA3AF]"
            >
              Next
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
