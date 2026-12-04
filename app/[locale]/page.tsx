import Image from "next/image";
import Link from "@/components/i18n/link";
import Script from "next/script";
import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { LatestBlogSection } from "@/components/home/latest-blog-section";
import { getLatestPublishedTechnicalArticles } from "@/lib/technical-exchange-feed";

export const metadata: Metadata = {
  title: "Professional SF6 Gas Handling Services | SSS",
  description:
    "One Service. Three Goals. Higher Efficiency, Lower Costs, Fewer Emissions. On-site SF6 recovery, evacuation, refilling, gas analysis, leak detection, custom equipment, and training.",
  alternates: { canonical: siteConfig.site_domain },
};

const overviewCards = [
  {
    title: "What We Do",
    body: "SF6 recovery, evacuation, refilling, gas analysis, and leak detection for electrical switchgear.",
    buttonLabel: "Explore Services",
    href: "#services",
    image: "/images/services/home/overview/02-overview-01-what-we-do-onsite-sf6-service.webp",
    alt: "Technician performing on-site SF6 gas handling service on electrical switchgear",
  },
  {
    title: "Who We Serve",
    body: "We support power utilities, switchgear manufacturers and maintenance contractors during commissioning, maintenance, and decommissioning.",
    buttonLabel: "See Our Experience",
    href: "/experience",
    image: "/images/services/home/overview/02-overview-02-who-we-serve-gis-substation.webp",
    alt: "High-voltage GIS substation served by SF6 handling specialists",
  },
  {
    title: "Equipment We Use",
    body: "We use mobile recovery units, vacuum pumps, filling kits, gas analyzers, and leak detectors for on-site SF6 work.",
    buttonLabel: "Explore Equipment",
    href: "/equipment",
    image: "/images/services/home/overview/02-overview-03-equipment-we-use-sf6-recovery-unit.webp",
    alt: "Technician operating mobile SF6 gas recovery unit at substation",
  },
];

const whoWeServeCards = [
  {
    line1: "POWER",
    line2: "UTILITIES",
    body: "SF6 recovery, refilling, and leak checks for substation maintenance.",
    image:
      "/images/services/home/who-we-serve/04-who-we-serve-01-power-utilities-substation-service.webp",
    alt: "SF6 gas cylinders and substation equipment for power utilities",
  },
  {
    line1: "SWITCHGEAR",
    line2: "MANUFACTURERS",
    body: "Custom SF6 handling equipment for production and factory testing.",
    image:
      "/images/services/home/who-we-serve/04-who-we-serve-02-switchgear-manufacturers-indoor-gis.webp",
    alt: "Indoor GIS assembly hall for switchgear manufacturers",
  },
  {
    line1: "MAINTENANCE",
    line2: "CONTRACTORS",
    body: "SF6 handling equipment and operator training for GIS maintenance.",
    image:
      "/images/services/home/who-we-serve/04-who-we-serve-03-maintenance-contractors-indoor-switchgear.webp",
    alt: "Indoor switchgear bay serviced by maintenance contractors",
  },
  {
    line1: "EPC",
    line2: "CONTRACTORS",
    body: "Evacuation, filling, and gas quality checks for substation commissioning.",
    image:
      "/images/services/home/who-we-serve/04-who-we-serve-04-epc-contractors-substation-field-service.webp",
    alt: "EPC field service team working with mobile SF6 service truck at substation",
  },
];

const serviceTools = [
  {
    lines: ["SF6 RECOVERY", "EQUIPMENT"],
    image:
      "/images/services/home/service-tools/05-service-tools-01-rf-051-sf6-recovery-equipment.webp",
    alt: "SF6 gas recovery equipment unit",
    href: "/equipment/sr-051",
  },
  {
    lines: ["SF6 FILLING", "EQUIPMENT"],
    image:
      "/images/services/home/service-tools/05-service-tools-02-rf-jfc-sf6-filling-kit.webp",
    alt: "SF-JFC+ Mobile SF6 Gas Filling Unit",
    href: "/equipment/sf-jfc-plus",
  },
  {
    lines: ["SF6 ANALYZER"],
    image:
      "/images/services/home/service-tools/05-service-tools-03-ra912f-sf6-gas-analyzer.webp",
    alt: "SA-915 Smart SF6 Gas Analyzer",
    href: "/equipment/sa-915",
  },
  {
    lines: ["SF6 LEAK", "DETECTOR"],
    image:
      "/images/services/home/service-tools/05-service-tools-04-lm-068-sf6-leak-detector.webp",
    alt: "Handheld SF6 leak detector",
    href: "/equipment/ld-32",
  },
  {
    lines: ["COUPLINGS"],
    image:
      "/images/services/home/service-tools/05-service-tools-05-sf6-couplings-kit.webp",
    alt: "SF6 couplings and adapter kit in carrying case",
    href: "/equipment/sc-jfp",
  },
];

function SubtleWorldMapSvg() {
  return (
    <svg
      viewBox="0 0 800 320"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute right-[8%] top-1/2 h-[150%] w-auto -translate-y-1/2 opacity-[0.14]"
    >
      {/* Simplified minimalist world continents silhouette for subtle backdrop */}
      <g fill="#6b7280">
        {/* North America */}
        <path d="M95 55 L165 48 L215 72 L205 112 L175 135 L145 148 L128 128 L108 115 L88 85 Z" />
        {/* South America */}
        <path d="M180 160 L218 168 L238 202 L222 252 L195 285 L182 268 L175 218 L168 184 Z" />
        {/* Europe */}
        <path d="M350 58 L415 50 L445 72 L430 102 L385 108 L352 96 L342 78 Z" />
        {/* Africa */}
        <path d="M355 122 L422 120 L458 158 L442 222 L408 265 L382 252 L365 202 L345 162 Z" />
        {/* Asia */}
        <path d="M448 52 L578 46 L652 74 L672 118 L632 158 L575 168 L528 148 L480 135 L446 108 Z" />
        {/* Oceania */}
        <path d="M618 202 L678 198 L702 232 L682 264 L635 258 L612 232 Z" />
        {/* Greenland */}
        <path d="M235 28 L285 24 L298 52 L262 66 L232 52 Z" />
      </g>
    </svg>
  );
}

export default async function Home() {
  const latestArticles = await getLatestPublishedTechnicalArticles(4);

  return (
    <div className="overflow-x-hidden bg-white text-[#111111]">
      <Script id="organization-schema" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: siteConfig.brand.legalName,
          url: siteConfig.site_domain,
          email: siteConfig.contact.email,
          telephone: siteConfig.contact.phone,
          description: siteConfig.site_description,
        })}
      </Script>

      {/* ================================================================
          01 — HERO (Full-width, independent of Overview grid)
      ================================================================ */}
      <section className="relative isolate flex min-h-[560px] w-full items-center overflow-hidden bg-[#1e3a5f] lg:min-h-[620px] xl:min-h-[660px]">
        <Image
          src="/images/services/home/banner/hero-bg.png"
          alt="Mobile SF6 gas handling service truck operating at a high-voltage substation with global service network"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] lg:object-[78%_center]"
        />

        {/* Subtle legibility vignette on mobile only */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent lg:hidden" />

        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 pt-24 pb-10 sm:px-8 lg:px-10 lg:pt-24 lg:pb-12">
          <div className="w-full max-w-[440px] bg-[#830e1c]/88 px-8 py-14 text-white shadow-2xl backdrop-blur-[1px] [clip-path:polygon(0_0,100%_7%,100%_93%,0_100%)] sm:px-10 sm:py-16 lg:w-[clamp(440px,31vw,520px)] lg:max-w-none lg:px-10 lg:py-24 lg:[clip-path:polygon(0_0,100%_12%,100%_86%,0_100%)]">
            <h1 className="font-display text-[44px] font-bold uppercase leading-[1.02] tracking-[-0.01em] text-white sm:text-[54px] lg:text-[63px] xl:text-[66px]">
              <span className="block whitespace-nowrap">ONE SERVICE.</span>
              <span className="block whitespace-nowrap">THREE GOALS.</span>
            </h1>

            <p className="mt-5 font-display text-[17px] font-bold uppercase leading-[1.18] tracking-[0.02em] text-white sm:text-[19px] lg:text-[21px]">
              <span className="block">HIGHER EFFICIENCY.</span>
              <span className="block">LOWER COSTS.</span>
              <span className="block">FEWER EMISSIONS.</span>
            </p>

            <p className="mt-4 text-[13.5px] font-normal leading-relaxed text-white/90 sm:text-[14px]">
              Professional SF6 gas handling services.
            </p>

            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 bg-white px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a] shadow-sm transition hover:bg-neutral-100"
              >
                <span>GET SERVICE</span>
                <span aria-hidden="true" className="text-[#9e1624]">
                  &rarr;
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          02 — THREE-COLUMN OVERVIEW BANNER
      ================================================================ */}
      <section className="bg-[#3d060e] py-14 text-white lg:py-16">
        <div className="mx-auto max-w-[1160px] px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
            {overviewCards.map((card, index) => (
              <div
                key={card.title}
                className="flex h-full flex-col justify-between border-l-2 border-[#b51c2b] pl-5"
              >
                <div>
                  <div
                    className={`relative w-full overflow-hidden bg-black/30 ${
                      index === 2
                        ? "h-[185px] lg:h-[198px]"
                        : "h-[185px] lg:h-[198px]"
                    }`}
                  >
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(min-width: 768px) 30vw, 100vw"
                      className="object-cover"
                    />
                  </div>

                  <h2 className="mt-5 font-display text-[23px] font-normal leading-tight text-white lg:text-[25px]">
                    {card.title}
                  </h2>

                  <p className="mt-2.5 text-[13px] leading-[1.6] text-white/85">
                    {card.body}
                  </p>
                </div>

                <div className="mt-6 pt-1">
                  <Link
                    href={card.href}
                    className="inline-flex min-w-[158px] items-center justify-between gap-4 bg-white px-4 py-2 text-[12px] font-semibold text-[#1a1a1a] transition hover:bg-neutral-100"
                  >
                    <span className="whitespace-nowrap">{card.buttonLabel}</span>
                    <span aria-hidden="true" className="font-bold text-[#b51c2b]">
                      &raquo;
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          03 — SERVICES BANNER (Deep crimson, 3 alternating rows)
      ================================================================ */}
      <section id="services" className="bg-[#841320] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1160px] px-6 lg:px-8">
          <h2 className="font-display text-[36px] font-bold uppercase leading-none tracking-[0.02em] text-white lg:text-[42px]">
            SERVICES
          </h2>

          <div className="mt-10 space-y-14 lg:mt-12 lg:space-y-16">
            {/* Row 1: Image left (diagonal right edge), text right */}
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/20 lg:[clip-path:polygon(0_0,93%_0,100%_100%,0_100%)]">
                <Image
                  src="/images/services/home/services/03-services-01-onsite-sf6-gas-handling.webp"
                  alt="Technician performing on-site SF6 gas handling on high-voltage switchgear"
                  fill
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="max-w-md">
                <h3 className="font-display text-[25px] font-bold uppercase leading-[1.12] tracking-[0.01em] text-white lg:text-[29px]">
                  SF6 GAS HANDLING SERVICES
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.65] text-white/90">
                  On-site SF6 recovery, evacuation, refilling, gas analysis, and
                  leak detection for electrical switchgear.
                </p>
                <div className="mt-5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 font-display text-[13px] font-bold uppercase tracking-[0.05em] text-white transition hover:underline underline-offset-4"
                  >
                    <span>REQUEST FIELD SERVICE</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Row 2: Text left, wide 4-unit substation image right (diagonal left edge, all 4 units & wheels intact) */}
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
              <div className="order-2 max-w-md lg:order-1">
                <h3 className="font-display text-[25px] font-bold uppercase leading-[1.12] tracking-[0.01em] text-white lg:text-[29px]">
                  <span className="block">CUSTOM SF6 GAS</span>
                  <span className="block">HANDLING EQUIPMENT</span>
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.65] text-white/90">
                  We design and build equipment to match your gas volumes, site
                  conditions, and operating requirements.
                </p>
                <div className="mt-5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 font-display text-[13px] font-bold uppercase tracking-[0.05em] text-white transition hover:underline underline-offset-4"
                  >
                    <span>DISCUSS YOUR EQUIPMENT NEEDS</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>

              <div className="order-1 w-full overflow-hidden bg-black/20 lg:order-2 lg:[clip-path:polygon(6%_0,100%_0,100%_100%,0_100%)]">
                <Image
                  src="/images/services/home/services/sf6-custom-equipment-substation.png"
                  alt="Four custom SF6 gas handling equipment units lined up at a substation"
                  width={1920}
                  height={900}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>

            {/* Row 3: Image left (diagonal right edge), text right */}
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/20 lg:[clip-path:polygon(0_0,93%_0,100%_100%,0_100%)]">
                <Image
                  src="/images/services/home/services/03-services-03-sf6-training-technical-visit.webp"
                  alt="Engineers and operators attending hands-on SF6 gas handling training"
                  fill
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="max-w-md">
                <h3 className="font-display text-[25px] font-bold uppercase leading-[1.12] tracking-[0.01em] text-white lg:text-[29px]">
                  SF6 GAS HANDLING TRAINING
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.65] text-white/90">
                  Hands-on training in equipment operation, gas recovery,
                  refilling, and routine maintenance.
                </p>
                <div className="mt-5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 font-display text-[13px] font-bold uppercase tracking-[0.05em] text-white transition hover:underline underline-offset-4"
                  >
                    <span>ASK ABOUT TRAINING</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          04 — WHO WE SERVE BANNER (Light cool gray + 4 cards + Worldwide strip)
      ================================================================ */}
      <section
        id="who-we-serve"
        className="bg-[#f1f1f2] py-16 text-[#111111] lg:py-20"
      >
        <div className="mx-auto max-w-[1160px] px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-[36px] font-bold uppercase leading-none tracking-[0.02em] text-[#111111] lg:text-[42px]">
              WHO WE SERVE
            </h2>
            <p className="mt-3 text-[13.5px] font-medium text-[#333333] sm:text-[14px]">
              SF6 gas handling support for utilities, manufacturers, and
              contractors.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whoWeServeCards.map((card) => (
              <article key={`${card.line1}-${card.line2}`} className="flex flex-col">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                    className="object-cover"
                  />
                  {/* Crimson slanted header overlay */}
                  <div className="absolute inset-x-0 top-0 z-10 bg-[#8e1522] px-4 pt-3 pb-5 [clip-path:polygon(0_0,100%_0,100%_76%,0_100%)]">
                    <h3 className="font-display text-[17px] font-bold uppercase leading-[1.08] tracking-[0.01em] text-white lg:text-[18px]">
                      <span className="block">{card.line1}</span>
                      <span className="block">{card.line2}</span>
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-[12.5px] leading-[1.55] text-[#222222]">
                  {card.body}
                </p>
              </article>
            ))}
          </div>

          {/* Worldwide full-width strip */}
          <div className="relative mt-8 overflow-hidden bg-white px-6 py-5 shadow-[0_1px_3px_rgba(0,0,0,0.06)] sm:px-8">
            <SubtleWorldMapSvg />
            <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-5">
                <h3 className="shrink-0 font-display text-[19px] font-bold uppercase tracking-[0.02em] text-[#111111] lg:text-[21px]">
                  SF6 SERVICES WORLDWIDE
                </h3>
                <span
                  aria-hidden="true"
                  className="hidden h-7 w-[2px] shrink-0 bg-[#9e1624] md:block"
                />
                <p className="max-w-md text-[13px] leading-[1.45] text-[#333333]">
                  We provide SF6 gas handling services to customers worldwide,
                  across all industries.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 font-display text-[13px] font-bold uppercase tracking-[0.05em] text-[#9e1624] transition hover:underline underline-offset-4"
              >
                <span>GET SERVICE</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          05 — SERVICE TOOLS BANNER (Pure white, 5 product cutouts in 1 row)
      ================================================================ */}
      <section
        id="service-tools"
        className="bg-white py-16 text-[#111111] lg:py-20"
      >
        <div className="mx-auto max-w-[1160px] px-6 lg:px-8">
          <h2 className="text-center font-display text-[36px] font-bold uppercase leading-none tracking-[0.02em] text-[#111111] lg:text-[42px]">
            SERVICE TOOLS
          </h2>

          <div className="mt-12 grid grid-cols-2 items-end gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-8">
            {serviceTools.map((tool) => (
              <Link
                key={tool.lines.join(" ")}
                href={tool.href}
                className="group flex flex-col items-center text-center"
              >
                <div className="relative flex h-[145px] w-full items-center justify-center p-2 lg:h-[168px]">
                  <Image
                    src={tool.image}
                    alt={tool.alt}
                    fill
                    sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw"
                    className="object-contain p-1 transition duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 min-h-[2.4em] font-display text-[14px] font-bold uppercase leading-[1.18] tracking-[0.02em] text-[#111111] transition group-hover:text-[#9e1624] lg:text-[15px]">
                  {tool.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h3>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/equipment"
              className="inline-flex items-center gap-3 font-display text-[15px] font-bold uppercase tracking-[0.05em] text-[#9e1624] transition hover:text-[#7a0f1b]"
            >
              <span className="underline decoration-[#9e1624] underline-offset-4">
                EXPLORE ALL EQUIPMENT
              </span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          06 — LATEST BLOG BANNER (Flush with Footer)
      ================================================================ */}
      <LatestBlogSection articles={latestArticles} />
    </div>
  );
}
