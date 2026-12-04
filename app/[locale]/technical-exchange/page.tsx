import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/site.config";
import { PageHero } from "@/components/layout/page-hero";
import { getPublishedTechnicalArticles } from "@/lib/technical-exchange-feed";
import { TechnicalExchangeList } from "@/components/technical-exchange/technical-exchange-list";

export const metadata: Metadata = {
  title: "Technical Exchange | SF6 Knowledge & Shared Experience",
  description:
    "Practical guidance for SF6 equipment and field service: gas handling, testing and monitoring, equipment guides, and field experience.",
  alternates: { canonical: `${siteConfig.site_domain}/technical-exchange` },
};

export default async function TechnicalExchangePage() {
  const publishedArticles = await getPublishedTechnicalArticles();

  return (
    <div className="font-commissioner flex flex-col bg-white text-[#1E1B1C]">
      {/* ================================================================
          HERO SECTION (Shared PageHero — #6D1321 baseline)
      ================================================================ */}
      <PageHero
        breadcrumbItems={[
          { label: "Services", href: "/" },
          { label: "Technical Exchange" },
        ]}
        title={
          <>
            <span className="block">SF6 KNOWLEDGE.</span>
            <span className="block">SHARED EXPERIENCE.</span>
          </>
        }
        subtitle="Practical guidance for SF6 equipment and field service."
        media={
          <div
            className="relative aspect-[16/9] w-full overflow-hidden"
            style={{
              clipPath: "polygon(6% 0%, 100% 0%, 94% 100%, 0% 100%)",
            }}
          >
            <Image
              src="/images/services/technical-exchange/hero.jpg"
              alt="Technical exchange discussion with engineers inspecting an SF6 gas analyzer in the exhibition hall"
              fill
              priority
              sizes="(min-width: 1024px) 680px, 100vw"
              className="object-cover object-[50%_46%]"
            />
          </div>
        }
      />

      {/* ================================================================
          PUBLISHED ARTICLES LIST (Dynamic source, newest-first, max 9/page)
      ================================================================ */}
      <TechnicalExchangeList articles={publishedArticles} />
    </div>
  );
}
