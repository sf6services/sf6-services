"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface TeamSlide {
  caption: string;
  image: string;
}

interface TeamCarouselProps {
  slides: TeamSlide[];
}

export function TeamCarousel({ slides }: TeamCarouselProps) {
  const [index, setIndex] = useState(0);
  const total = slides.length;
  const active = slides[index] ?? slides[0];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section id="team" className="bg-white py-16 text-[#111827] lg:py-20">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
          {/* Left: Heading & copy */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#BA0C2F]">
              02 / OUR PEOPLE
            </p>
            <h2 className="mt-2 font-display text-[36px] font-bold leading-[1.06] text-[#111827] lg:text-[42px]">
              A team built for fieldwork.
            </h2>
            <p className="mt-4 max-w-md text-[14px] leading-[1.65] text-[#4B5563]">
              Our engineers and technicians support SF6 work from planning
              through field service. They bring equipment knowledge and hands-on
              experience to each job.
            </p>
          </div>

          {/* Right: Single full-bleed 8:5 photo + matching caption + controls */}
          <div>
            <div className="relative aspect-[8/5] w-full overflow-hidden bg-neutral-100">
              <Image
                key={active.image}
                src={active.image}
                alt={active.caption}
                fill
                sizes="(min-width: 1024px) 680px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-4">
              <p
                aria-live="polite"
                className="text-[13px] font-medium text-[#4B5563]"
              >
                {active.caption}
              </p>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous team photo"
                  className="flex h-9 w-9 items-center justify-center bg-[#7A1020] text-white transition hover:bg-[#9B162A]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next team photo"
                  className="flex h-9 w-9 items-center justify-center bg-[#7A1020] text-white transition hover:bg-[#9B162A]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
