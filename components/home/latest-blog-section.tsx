"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/i18n/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { TechnicalArticleSummary } from "@/lib/technical-articles";
import { buildHomeLatestBlogSlots } from "./latest-blog-helpers";

interface LatestBlogSectionProps {
  articles: readonly TechnicalArticleSummary[];
}

export function LatestBlogSection({ articles }: LatestBlogSectionProps) {
  const slots = buildHomeLatestBlogSlots(articles);
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 1) {
      setCanScrollPrev(false);
      setCanScrollNext(false);
      return;
    }
    setCanScrollPrev(el.scrollLeft > 1);
    setCanScrollNext(el.scrollLeft < maxScroll - 1);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const handleScroll = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.8));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const hasScrollableOverflow = canScrollPrev || canScrollNext;

  return (
    <section
      id="latest-blog"
      className="bg-[#8c1522] py-14 text-white lg:py-16"
    >
      <div className="mx-auto max-w-[1160px] px-6 lg:px-8">
        {/* Top row: Heading + View All Articles */}
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h2 className="font-display text-[32px] font-bold uppercase leading-none tracking-[0.02em] text-white lg:text-[38px]">
              LATEST BLOG
            </h2>

            {/* Arrow controls: shown only when the horizontal track actually overflows (mobile/tablet);
                hidden on desktop where all 4 slots are visible and never cycle placeholders. */}
            {hasScrollableOverflow && (
              <div className="mt-3.5 flex items-center gap-2 lg:hidden">
                <button
                  type="button"
                  onClick={() => handleScroll("prev")}
                  disabled={!canScrollPrev}
                  aria-label="Previous articles"
                  className="flex h-7 w-7 items-center justify-center bg-[#4d0a12] text-white transition hover:bg-[#3a070d] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleScroll("next")}
                  disabled={!canScrollNext}
                  aria-label="Next articles"
                  className="flex h-7 w-7 items-center justify-center bg-[#b81d2c] text-white transition hover:bg-[#ce2132] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <Link
            href="/technical-exchange"
            className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/95 underline underline-offset-4 transition hover:text-white"
          >
            VIEW ALL ARTICLES
          </Link>
        </div>

        {/* 4 uniform equal columns on desktop / horizontal scroll row on mobile.
            Uniform 16:9 aspect ratio aligns all card image bottoms and text baselines evenly. */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:items-start lg:overflow-visible lg:pb-0"
        >
          {slots.map((slot) =>
            slot.kind === "article" ? (
              <article
                key={slot.id}
                className="group w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-auto"
              >
                <Link href={slot.href} className="block">
                  <div className="relative aspect-video w-full overflow-hidden bg-black/25">
                    <Image
                      src={slot.image}
                      alt={slot.alt}
                      fill
                      sizes="(min-width: 1024px) 24vw, (min-width: 640px) 44vw, 78vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.09em] text-white/80">
                    {slot.category}
                  </p>
                  <h3 className="mt-1 font-display text-[19px] font-normal leading-[1.2] text-white transition group-hover:underline underline-offset-4 lg:text-[21px]">
                    {slot.title}
                  </h3>
                </Link>
              </article>
            ) : (
              <article
                key={slot.id}
                aria-disabled="true"
                className="w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-auto"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-black/25">
                  <Image
                    src={slot.image}
                    alt={slot.alt}
                    fill
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 44vw, 78vw"
                    className="object-cover opacity-85"
                  />
                </div>
                <p className="mt-3 font-display text-[19px] font-normal leading-[1.2] text-white/75 lg:text-[21px]">
                  {slot.label}
                </p>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}
