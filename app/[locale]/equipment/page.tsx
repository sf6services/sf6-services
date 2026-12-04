import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/site.config";
import {
  equipmentCategories,
  equipmentProducts,
  resolveCategorySlug,
} from "@/lib/equipment-products";
import { EquipmentCatalogClient } from "@/components/equipment/equipment-catalog-client";
import { PageHero } from "@/components/layout/page-hero";

export const metadata: Metadata = {
  title: "Equipment for SF6 Service | SSS Equipment Catalog",
  description:
    "Find equipment for SF6 recovery, evacuation, refilling, gas analysis, leak detection, density monitoring, and connections.",
  alternates: { canonical: `${siteConfig.site_domain}/equipment` },
};

export default async function EquipmentDirectoryPage({
  searchParams,
}: {
  searchParams?: Promise<{ q?: string; category?: string }>;
}) {
  const resolved = await searchParams;
  const initialQuery = (resolved?.q ?? "").trim();
  const initialCategorySlug = resolveCategorySlug(resolved?.category);

  return (
    <div className="font-commissioner bg-[#FCFDFD] text-[#1E1B1C]">
      {/* ================================================================
          HERO SECTION (Shared PageHero — #6D1321 baseline)
      ================================================================ */}
      <PageHero
        breadcrumbItems={[
          { label: "Services", href: "/" },
          { label: "Equipment" },
        ]}
        title={
          <>
            <span className="block">EQUIPMENT FOR</span>
            <span className="block">SF6 SERVICE.</span>
          </>
        }
        subtitle="Find equipment for recovery, evacuation, refilling, analysis, and leak detection."
        media={
          <div
            className="relative aspect-[16/9] w-full overflow-hidden"
            style={{
              clipPath: "polygon(13% 0%, 100% 0%, 87% 100%, 0% 100%)",
            }}
          >
            <Image
              src="/images/services/equipment/hero.webp"
              alt="SSS SF6 service equipment lineup including recovery units, analyzers, filling carts, and monitors"
              fill
              priority
              sizes="(min-width: 1024px) 680px, 100vw"
              className="object-cover object-center"
            />
          </div>
        }
      />

      {/* ================================================================
          TASK CATEGORY FILTER + SEARCH + 3x2 PRODUCT GRID + PAGINATION
      ================================================================ */}
      <EquipmentCatalogClient
        products={equipmentProducts}
        categories={equipmentCategories}
        initialCategorySlug={initialCategorySlug}
        initialQuery={initialQuery}
      />
    </div>
  );
}
