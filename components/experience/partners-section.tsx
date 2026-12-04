"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface PartnerLogo {
  name: string;
  image: string;
}

interface PartnersSectionProps {
  partners: PartnerLogo[];
}

// Six animated curved beam routes from Zhengzhou (434, 165) in a 1000x467 coordinate frame
// aligned directly to 09-global-network-map.png geometry.
const globalRoutes = [
  { id: "europe", d: "M 434 165 Q 320 68 209 123", delay: "0s", dest: [209, 123] },
  { id: "africa", d: "M 434 165 Q 302 126 198 254", delay: "0.55s", dest: [198, 254] },
  { id: "asia", d: "M 434 165 Q 410 202 404 241", delay: "1.1s", dest: [404, 241] },
  { id: "oceania", d: "M 434 165 Q 470 250 484 342", delay: "1.65s", dest: [484, 342] },
  { id: "north-america", d: "M 434 165 Q 618 68 782 144", delay: "2.2s", dest: [782, 144] },
  { id: "south-america", d: "M 434 165 Q 690 102 930 314", delay: "2.75s", dest: [930, 314] },
] as const;

export function PartnersSection({ partners }: PartnersSectionProps) {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;
  const maxStart = Math.max(0, partners.length - visibleCount);

  const prev = () =>
    setStartIndex((i) => (i <= 0 ? maxStart : i - 1));
  const next = () =>
    setStartIndex((i) => (i >= maxStart ? 0 : i + 1));

  const visiblePartners = partners.slice(startIndex, startIndex + visibleCount);

  return (
    <section
      id="partners"
      className="bg-[#111821] py-16 text-white lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          {/* Left: Heading, copy, 3-logo white row + controls */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#D93848]">
              03 / GLOBAL PARTNERSHIPS
            </p>
            <h2 className="mt-2 font-display text-[36px] font-bold leading-[1.06] text-white lg:text-[42px]">
              Working with partners worldwide.
            </h2>
            <p className="mt-4 max-w-md text-[14px] leading-[1.65] text-slate-300">
              We work with industry partners to share technical expertise and
              support SF₆ projects across markets.
            </p>

            {/* 3 visible partner logos in crisp white cells */}
            <div className="mt-7 grid grid-cols-3 gap-3">
              {visiblePartners.map((partner) => (
                <div
                  key={partner.name}
                  className="relative flex h-[68px] items-center justify-center rounded-[4px] bg-white px-3 py-2 shadow-sm"
                  title={partner.name}
                >
                  <Image
                    src={partner.image}
                    alt={partner.name}
                    fill
                    sizes="140px"
                    className="object-contain p-2.5"
                  />
                </div>
              ))}
            </div>

            {/* Slider navigation */}
            <div className="mt-4 flex items-center gap-3 text-[12px] text-slate-400">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous partner logos"
                className="flex h-7 w-7 items-center justify-center rounded-[3px] border border-white/15 text-white/80 transition hover:border-white/40 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <span aria-live="polite" className="font-medium tabular-nums">
                {startIndex + 1} / {maxStart + 1}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Next partner logos"
                className="flex h-7 w-7 items-center justify-center rounded-[3px] border border-white/15 text-white/80 transition hover:border-white/40 hover:text-white"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right: Pacific-centered dotted global map + 6 animated SVG beam routes */}
          <div className="relative w-full">
            <div className="relative mx-auto w-full max-w-[740px]">
              <Image
                src="/images/services/experience/partners/09-global-network-map.png"
                alt="Global SF6 service network map centered on Zhengzhou, China"
                width={1200}
                height={560}
                sizes="(min-width: 1024px) 700px, 100vw"
                className="block h-auto w-full select-none opacity-95"
              />

              {/* Synchronized SVG animated routes + Zhengzhou hub badge */}
              <svg
                viewBox="0 0 1000 467"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  <linearGradient
                    id="beamGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#FF5263" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#FFB4BC" stopOpacity="0.95" />
                  </linearGradient>
                </defs>

                {globalRoutes.map((route) => (
                  <g key={route.id}>
                    {/* Subtle static guide line */}
                    <path
                      d={route.d}
                      fill="none"
                      stroke="#FF4D5E"
                      strokeOpacity="0.28"
                      strokeWidth="1.4"
                    />
                    {/* Animated light beam pulse */}
                    <path
                      d={route.d}
                      fill="none"
                      stroke="url(#beamGrad)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      className="partner-beam-pulse"
                      style={{ animationDelay: route.delay }}
                    />
                    {/* Destination node */}
                    <circle
                      cx={route.dest[0]}
                      cy={route.dest[1]}
                      r="4"
                      fill="#FF9AA5"
                    />
                  </g>
                ))}

                {/* Zhengzhou hub pulse ring + center dot */}
                <circle
                  cx="434"
                  cy="165"
                  r="10"
                  fill="none"
                  stroke="#FF4D5E"
                  strokeWidth="2"
                  className="partner-hub-ring"
                />
                <circle cx="434" cy="165" r="5.5" fill="#E11D48" />
                <circle cx="434" cy="165" r="2.2" fill="#FFFFFF" />
              </svg>

              {/* Crisp Zhengzhou, China callout badge */}
              <div className="pointer-events-none absolute left-[45%] top-[30%] hidden items-center gap-1.5 rounded-[3px] bg-[#9B162A] px-2.5 py-1 text-[11px] font-semibold tracking-[0.02em] text-white shadow-md sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                <span>Zhengzhou, China</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
