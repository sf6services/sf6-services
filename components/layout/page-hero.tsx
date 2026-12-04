import type { ReactNode } from "react";
import {
  HeroBreadcrumb,
  type HeroBreadcrumbItem,
} from "@/components/layout/hero-breadcrumb";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  breadcrumbItems: readonly HeroBreadcrumbItem[];
  title: ReactNode;
  subtitle: ReactNode;
  media: ReactNode;
  mediaWrapperClassName?: string;
}

/**
 * Shared two-column burgundy Hero component used across:
 * - Experience
 * - Equipment
 * - Get Service
 * - Technical Exchange
 *
 * Baseline visual tokens match the confirmed Equipment Hero:
 * - Continuous #6D1321 burgundy background below the seamless #6D1321 header
 * - max-w-[1240px] container with consistent left alignment baseline
 * - Unified HeroBreadcrumb (13px / 20px Commissioner, 20px above H1)
 * - Oswald bold uppercase H1 (44px / sm:52px / lg:58px, leading 1.02, tracking -0.01em)
 * - Commissioner 16px / 1.55 white/90 subtitle (mt-4, max-w-[380px])
 */
export function PageHero({
  breadcrumbItems,
  title,
  subtitle,
  media,
  mediaWrapperClassName,
}: PageHeroProps) {
  return (
    <section className="font-commissioner w-full overflow-x-clip bg-[#6D1321] text-white">
      <div className="mx-auto max-w-[1240px] px-6 pt-8 pb-12 lg:pt-10 lg:pb-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 5 cols: Unified Breadcrumb + Main Heading + Subtitle */}
          <div className="lg:col-span-5">
            <HeroBreadcrumb items={breadcrumbItems} />
            <h1 className="font-display text-[44px] font-bold uppercase leading-[1.02] tracking-[-0.01em] text-white sm:text-[52px] lg:text-[58px]">
              {title}
            </h1>
            <p className="mt-4 max-w-[380px] text-[16px] font-normal leading-[1.55] text-white/90">
              {subtitle}
            </p>
          </div>

          {/* Right 7 cols: Page-specific Hero image & approved clip-path */}
          <div className={cn("lg:col-span-7", mediaWrapperClassName)}>
            {media}
          </div>
        </div>
      </div>
    </section>
  );
}
