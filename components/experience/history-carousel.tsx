"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface HistoryMilestone {
  number: string;
  year: string;
  title: string;
  description: string;
  image: string;
}

interface HistoryCarouselProps {
  milestones: HistoryMilestone[];
}

export function HistoryCarousel({ milestones }: HistoryCarouselProps) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const total = milestones.length;
  const active = milestones[index] ?? milestones[0];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) next();
      else prev();
    }
  };

  return (
    <section
      id="history"
      aria-label="Our History"
      className="bg-[#EFF1F0] py-16 text-[#111827] lg:py-20"
    >
      <div
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="mx-auto max-w-[1240px] px-6 outline-none focus-visible:ring-2 focus-visible:ring-[#701726]/40"
      >
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* Left: 1200x750 (8:5) full image + counter + arrows */}
          <div>
            <div className="relative aspect-[8/5] w-full overflow-hidden bg-white shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
              <Image
                key={active.image}
                src={active.image}
                alt={`${active.year} — ${active.title}`}
                fill
                sizes="(min-width: 1024px) 620px, 100vw"
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span
                aria-live="polite"
                className="text-[12px] font-semibold tracking-[0.06em] text-[#625D5E]"
              >
                {active.number} / {String(total).padStart(2, "0")}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous history milestone"
                  className="flex h-9 w-9 items-center justify-center bg-[#7A1020] text-white transition hover:bg-[#9B162A]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next history milestone"
                  className="flex h-9 w-9 items-center justify-center bg-[#7A1020] text-white transition hover:bg-[#9B162A]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Fixed heading + synchronized year, milestone, description */}
          <div className="pt-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#BA0C2F]">
              01 / OUR HISTORY
            </p>
            <h2 className="mt-2 font-display text-[36px] font-bold leading-[1.06] text-[#111827] lg:text-[42px]">
              Three decades of experience.
            </h2>
            <p className="mt-3 max-w-md text-[14px] leading-[1.65] text-[#4B5563]">
              Over 30 years of advancing precision SF₆ gas maintenance,
              telemetry instrumentation, and comprehensive field service
              solutions.
            </p>

            <div className="mt-7 border-t border-[#D8DCDA] pt-6" aria-live="polite">
              <p className="font-display text-[48px] font-bold leading-none text-[#BA0C2F] lg:text-[56px]">
                {active.year}
              </p>
              <h3 className="mt-3 text-[19px] font-bold leading-snug text-[#111827] lg:text-[21px]">
                {active.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#4B5563]">
                {active.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
