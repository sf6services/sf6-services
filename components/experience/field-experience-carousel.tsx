"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface FieldExperienceItem {
  category: string;
  title: string;
  description: string;
  image: string;
}

interface FieldExperienceCarouselProps {
  items: FieldExperienceItem[];
}

export function FieldExperienceCarousel({
  items,
}: FieldExperienceCarouselProps) {
  const [startIndex, setStartIndex] = useState(0);
  const visibleDesktop = 3;
  const total = items.length;
  const maxStart = Math.max(0, total - visibleDesktop);

  const prev = () => setStartIndex((i) => Math.max(0, i - 1));
  const next = () => setStartIndex((i) => Math.min(maxStart, i + 1));

  const visibleItems = items.slice(startIndex, startIndex + visibleDesktop);
  const rangeStart = startIndex + 1;
  const rangeEnd = Math.min(total, startIndex + visibleDesktop);

  return (
    <section
      id="field-experience"
      className="bg-white py-16 text-[#111827] lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-6">
        {/* Header row + pagination controls */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#BA0C2F]">
              04 / FIELD EXPERIENCE
            </p>
            <h2 className="mt-2 font-display text-[36px] font-bold leading-[1.06] text-[#111827] lg:text-[42px]">
              Our work in the field.
            </h2>
            <p className="mt-2.5 max-w-xl text-[14px] leading-[1.6] text-[#4B5563]">
              Explore the SF6 work our team supports in the field, from
              commissioning to decommissioning.
            </p>
          </div>

          {/* Desktop prev / range / next controls */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={prev}
              disabled={startIndex === 0}
              aria-label="Previous field experience cards"
              className="flex h-10 w-10 items-center justify-center border border-[#D1D5DB] bg-white text-[#374151] transition hover:border-[#BA0C2F] hover:text-[#BA0C2F] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span
              aria-live="polite"
              className="min-w-[56px] text-center text-[13px] font-semibold tabular-nums text-[#4B5563]"
            >
              {rangeStart}&ndash;{rangeEnd} / {total}
            </span>
            <button
              type="button"
              onClick={next}
              disabled={startIndex >= maxStart}
              aria-label="Next field experience cards"
              className="flex h-10 w-10 items-center justify-center bg-[#BA0C2F] text-white transition hover:bg-[#960925] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop 3-up windowed view */}
        <div className="mt-9 hidden grid-cols-3 gap-6 lg:grid">
          {visibleItems.map((item) => (
            <article
              key={item.title}
              className="flex flex-col border border-[#E5E7EB] border-b-2 border-b-[#BA0C2F] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#111827]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="380px"
                  className="object-contain"
                />
              </div>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.1em] text-[#BA0C2F]">
                {item.category}
              </p>
              <h3 className="mt-1.5 font-display text-[22px] font-bold leading-snug text-[#111827]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-[1.55] text-[#4B5563]">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        {/* Mobile / Tablet horizontal scroll gallery showing all 7 cards */}
        <div className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:hidden">
          {items.map((item) => (
            <article
              key={item.title}
              className="flex w-[80vw] shrink-0 snap-start flex-col border border-[#E5E7EB] border-b-2 border-b-[#BA0C2F] bg-white p-4 sm:w-[46vw]"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#111827]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 640px) 46vw, 80vw"
                  className="object-contain"
                />
              </div>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.1em] text-[#BA0C2F]">
                {item.category}
              </p>
              <h3 className="mt-1.5 font-display text-[21px] font-bold leading-snug text-[#111827]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-[1.55] text-[#4B5563]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
