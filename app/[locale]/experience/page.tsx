import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/site.config";
import { PageHero } from "@/components/layout/page-hero";
import {
  HistoryCarousel,
  type HistoryMilestone,
} from "@/components/experience/history-carousel";
import {
  TeamCarousel,
  type TeamSlide,
} from "@/components/experience/team-carousel";
import {
  PartnersSection,
  type PartnerLogo,
} from "@/components/experience/partners-section";
import {
  FieldExperienceCarousel,
  type FieldExperienceItem,
} from "@/components/experience/field-experience-carousel";

export const metadata: Metadata = {
  title: "Experience | Three Decades of SF6 Gas Handling & Engineering",
  description:
    "Explore three decades of SF6 gas handling experience, 600+ patents, field engineering teams, global partnerships, on-site project work, and our manufacturing facility.",
  alternates: { canonical: `${siteConfig.site_domain}/experience` },
};

const sectionNavItems = [
  { label: "History", href: "#history" },
  { label: "Achievements", href: "#achievements" },
  { label: "Team", href: "#team" },
  { label: "Partners", href: "#partners" },
  { label: "Field Experience", href: "#field-experience" },
  { label: "Our Factory", href: "#our-factory" },
] as const;

const historyMilestones: HistoryMilestone[] = [
  {
    number: "01",
    year: "1997",
    title: "Online Hydrogen Moisture Analyzer",
    description:
      "We developed an online moisture analyzer for hydrogen in-house.",
    image:
      "/images/services/experience/history/01-online-hydrogen-moisture-analyzer.webp",
  },
  {
    number: "02",
    year: "1999",
    title: "Precision Dew Point Meter",
    description: "We developed a precision dew point meter in-house.",
    image:
      "/images/services/experience/history/02-precision-dew-point-meter.webp",
  },
  {
    number: "03",
    year: "2002",
    title: "Precision Dew Point Meter with Drying Protection",
    description:
      "We developed China’s first precision dew point meter with a drying protection system.",
    image:
      "/images/services/experience/history/03-precision-dew-point-meter-with-drying-protection.webp",
  },
  {
    number: "04",
    year: "2006",
    title: "SF₆ Recovery and Purification Cart",
    description:
      "We developed China’s first SF₆ recovery and purification cart.",
    image:
      "/images/services/experience/history/04-sf-recovery-and-purification-cart.webp",
  },
  {
    number: "05",
    year: "2006",
    title: "RA601 Series Gas Analyzers",
    description: "We developed the RA601 series of gas analyzers in-house.",
    image:
      "/images/services/experience/history/05-ra601-series-gas-analyzers.webp",
  },
  {
    number: "06",
    year: "2009",
    title: "SF₆ Gas Recovery Services",
    description: "We began providing SF₆ gas recovery services.",
    image:
      "/images/services/experience/history/06-sf-gas-recovery-services.webp",
  },
  {
    number: "07",
    year: "2011",
    title: "SF₆ Sensor Development",
    description: "We developed an SF₆ sensor in-house.",
    image: "/images/services/experience/history/07-sf-sensor-development.webp",
  },
  {
    number: "08",
    year: "2013",
    title: "SF₆ Recovery Services Across China",
    description: "Our SF₆ recovery operations served customers across China.",
    image:
      "/images/services/experience/history/08-sf-recovery-services-across-china.webp",
  },
  {
    number: "09",
    year: "2015",
    title: "First SF₆ Recovery Facility",
    description:
      "We completed our first SF₆ recovery facility in Shaanxi Province, China.",
    image:
      "/images/services/experience/history/09-first-sf-recovery-facility.webp",
  },
  {
    number: "10",
    year: "2016",
    title: "Smart Production Line",
    description: "We completed our smart production line.",
    image: "/images/services/experience/history/10-smart-production-line.webp",
  },
  {
    number: "11",
    year: "2016",
    title: "Entry into the South Korean Market",
    description:
      "We introduced our SF₆ recovery cart to the South Korean market.",
    image:
      "/images/services/experience/history/11-entry-into-the-south-korean-market.webp",
  },
  {
    number: "12",
    year: "2017",
    title: "IoT Monitoring Center",
    description:
      "Our Internet of Things (IoT) monitoring center began operations.",
    image: "/images/services/experience/history/12-iot-monitoring-center.webp",
  },
  {
    number: "13",
    year: "2026",
    title: "Science and Technology Research Institute",
    description:
      "We established our Science and Technology Research Institute.",
    image:
      "/images/services/experience/history/13-science-and-technology-research-institute.webp",
  },
];

const topAchievements = [
  { number: "600", label: "Total Patents", slant: "right" as const },
  { number: "70", label: "Invention Patents", slant: "right" as const },
  { number: "70", label: "Software Copyrights", slant: "right" as const },
];

const bottomAchievements = [
  { number: "300", label: "Utility Model Patents", slant: "left" as const },
  { number: "60", label: "Standards We Helped Develop", slant: "left" as const },
];

const allAchievements = [...topAchievements, ...bottomAchievements];

const teamSlides: TeamSlide[] = [
  {
    caption: "Technicians at a substation",
    image:
      "/images/services/experience/team/01-technicians-at-a-substation.webp",
  },
  {
    caption: "Team members at the workbench",
    image:
      "/images/services/experience/team/02-team-members-at-the-workbench.webp",
  },
  {
    caption: "Team members in the office",
    image: "/images/services/experience/team/03-team-members-in-the-office.webp",
  },
  {
    caption: "Colleagues at an equipment display",
    image:
      "/images/services/experience/team/04-colleagues-at-an-equipment-display.webp",
  },
  {
    caption:
      "Technicians working on gas-insulated switchgear at a substation",
    image:
      "/images/services/experience/team/05-technicians-working-on-gas-insulated-switchgear-at-a-substation.webp",
  },
];

const partnerLogos: PartnerLogo[] = [
  {
    name: "Inner Mongolia Power Grid",
    image:
      "/images/services/experience/partners/01-inner-mongolia-power-grid.png",
  },
  {
    name: "State Grid",
    image: "/images/services/experience/partners/02-state-grid.png",
  },
  {
    name: "China Guodian",
    image: "/images/services/experience/partners/03-china-guodian.png",
  },
  {
    name: "Shanghai Electric",
    image: "/images/services/experience/partners/04-shanghai-electric.png",
  },
  {
    name: "Harbin Electric",
    image: "/images/services/experience/partners/05-harbin-electric.png",
  },
  {
    name: "China Southern Power Grid",
    image:
      "/images/services/experience/partners/06-china-southern-power-grid.png",
  },
  {
    name: "REM S.r.l.",
    image: "/images/services/experience/partners/07-rem-s-r-l.png",
  },
  {
    name: "King Mongkut's University of Technology North Bangkok",
    image:
      "/images/services/experience/partners/08-king-mongkut-s-university-of-technology-north-bangkok.png",
  },
];

const fieldExperienceItems: FieldExperienceItem[] = [
  {
    category: "Substations",
    title: "On-site gas recovery",
    description: "Mobile SF6 recovery equipment for work at substations.",
    image:
      "/images/services/experience/field-experience/01-on-site-gas-recovery.webp",
  },
  {
    category: "Switchgear",
    title: "Evacuation and refilling",
    description:
      "Gas handling for switchgear commissioning and maintenance.",
    image:
      "/images/services/experience/field-experience/02-evacuation-and-refilling.webp",
  },
  {
    category: "Gas quality",
    title: "SF6 gas analysis",
    description:
      "Field checks for gas purity, moisture, and decomposition products.",
    image:
      "/images/services/experience/field-experience/03-sf6-gas-analysis.webp",
  },
  {
    category: "Commissioning",
    title: "Support for new installations",
    description:
      "SF6 gas handling during the commissioning of switchgear.",
    image:
      "/images/services/experience/field-experience/04-support-for-new-installations.webp",
  },
  {
    category: "Planned outages",
    title: "Switchgear maintenance support",
    description:
      "Gas handling before and after scheduled maintenance.",
    image:
      "/images/services/experience/field-experience/05-switchgear-maintenance-support.webp",
  },
  {
    category: "Decommissioning",
    title: "Gas recovery from retired equipment",
    description: "Recovery of SF6 from switchgear taken out of service.",
    image:
      "/images/services/experience/field-experience/06-gas-recovery-from-retired-equipment.webp",
  },
  {
    category: "Operator training",
    title: "Hands-on equipment training",
    description:
      "Field instruction on SF6 handling equipment and routine checks.",
    image:
      "/images/services/experience/field-experience/07-hands-on-equipment-training.webp",
  },
];

export default function ExperiencePage() {
  return (
    <div className="overflow-x-hidden bg-white text-[#111827]">
      {/* ================================================================
          01 — UNIFIED BURGUNDY HERO (Shared PageHero — #6D1321 baseline)
      ================================================================ */}
      <PageHero
        breadcrumbItems={[
          { label: "Services", href: "/" },
          { label: "Experience" },
        ]}
        title={
          <>
            <span className="block">WE CAN DO</span>
            <span className="block">THE BEST!</span>
          </>
        }
        subtitle="On-site SF₆ gas handling and technical support for utilities, manufacturers, and contractors."
        media={
          <div className="relative aspect-[16/9] w-full overflow-hidden lg:[clip-path:polygon(42%_0%,100%_36%,100%_100%,14%_100%,0%_84%)]">
            <Image
              src="/images/services/experience/hero/01-hero-showroom.png"
              alt="SSS SF6 showroom display with engineering team and mobile service unit model"
              fill
              priority
              sizes="(min-width: 1024px) 680px, 100vw"
              className="object-cover object-center"
            />
          </div>
        }
      />

      {/* ================================================================
          IN-PAGE SECTION NAVIGATION BAR (Exact spec: #F6F3F2, 52px, normal flow)
      ================================================================ */}
      <nav
        aria-label="Experience sections"
        className="w-full bg-[#F6F3F2]"
      >
        <div className="no-scrollbar mx-auto flex min-h-[52px] max-w-[1240px] items-center justify-start gap-[27px] overflow-x-auto px-6">
          {sectionNavItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex-none whitespace-nowrap py-4 text-[15px] font-bold leading-[20px] text-[#111827] no-underline transition hover:text-[#701726] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#701726]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ================================================================
          02 — HISTORY (13 Milestones, Swipe + Keyboard)
      ================================================================ */}
      <HistoryCarousel milestones={historyMilestones} />

      {/* ================================================================
          03 — ACHIEVEMENTS (Dark Burgundy, 5 Tall 300x336px Angled Cards: 3 + 2)
      ================================================================ */}
      <section
        id="achievements"
        className="bg-[#5B0E1A] pt-[24px] pb-[72px] text-white"
      >
        <div className="mx-auto max-w-[1240px] px-6">
          <h2 className="text-center font-display text-[36px] font-bold leading-[44px] text-white sm:text-[48px] sm:leading-[58px]">
            Our achievements so far
          </h2>

          {/* Desktop (>=1060px): Two independent centered flex rows (996px top, 632px bottom) */}
          <div className="mt-[56px] hidden min-[1060px]:block">
            <div className="flex items-center justify-center gap-[48px]">
              {topAchievements.map((item) => (
                <div
                  key={item.label}
                  className="relative flex h-[336px] w-[300px] shrink-0 flex-col justify-center px-[40px] text-left"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#8B1222]"
                    style={{
                      clipPath: "polygon(0 0, 100% 20%, 100% 80%, 0 100%)",
                    }}
                  />
                  <div className="relative z-10">
                    <p className="inline-flex items-center font-display text-[64px] font-bold leading-[1.05] text-white">
                      <span>{item.number}</span>
                      <span className="ml-[2px] text-[0.82em] leading-none">+</span>
                    </p>
                    <p className="mt-[12px] text-[15px] font-normal leading-[22px] text-white">
                      {item.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-[40px] flex items-center justify-center gap-[32px]">
              {bottomAchievements.map((item) => (
                <div
                  key={item.label}
                  className="relative flex h-[336px] w-[300px] shrink-0 flex-col justify-center px-[40px] text-left"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#8B1222]"
                    style={{
                      clipPath: "polygon(0 20%, 100% 0, 100% 100%, 0 80%)",
                    }}
                  />
                  <div className="relative z-10">
                    <p className="inline-flex items-center font-display text-[64px] font-bold leading-[1.05] text-white">
                      <span>{item.number}</span>
                      <span className="ml-[2px] text-[0.82em] leading-none">+</span>
                    </p>
                    <p className="mt-[12px] text-[15px] font-normal leading-[22px] text-white">
                      {item.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tablet & Mobile (<1060px): 2-col centered on tablet, 1-col preserving 300:336 ratio on mobile */}
          <div className="mx-auto mt-[48px] flex max-w-[632px] flex-wrap items-center justify-center gap-6 sm:gap-8 min-[1060px]:hidden">
            {allAchievements.map((item) => (
              <div
                key={item.label}
                className="relative flex aspect-[300/336] w-[min(300px,100%)] shrink-0 flex-col justify-center px-[40px] text-left sm:h-[336px] sm:w-[300px]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#8B1222]"
                  style={{
                    clipPath:
                      item.slant === "right"
                        ? "polygon(0 0, 100% 20%, 100% 80%, 0 100%)"
                        : "polygon(0 20%, 100% 0, 100% 100%, 0 80%)",
                  }}
                />
                <div className="relative z-10">
                  <p className="inline-flex items-center font-display text-[56px] font-bold leading-[1.05] text-white sm:text-[64px]">
                    <span>{item.number}</span>
                    <span className="ml-[2px] text-[0.82em] leading-none">+</span>
                  </p>
                  <p className="mt-[12px] text-[15px] font-normal leading-[22px] text-white">
                    {item.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          04 — TEAM (5 Full-bleed 8:5 Photos + Captions)
      ================================================================ */}
      <TeamCarousel slides={teamSlides} />

      {/* ================================================================
          05 — GLOBAL PARTNERSHIPS (8 Logos + Pacific Animated Map)
      ================================================================ */}
      <PartnersSection partners={partnerLogos} />

      {/* ================================================================
          06 — FIELD EXPERIENCE (7-Card Horizontal Gallery)
      ================================================================ */}
      <FieldExperienceCarousel items={fieldExperienceItems} />

      {/* ================================================================
          07 — OUR FACTORY (Desktop Mosaic: 1 Large Left + 2 Stacked Right)
      ================================================================ */}
      <section
        id="our-factory"
        className="bg-[#F4F4F5] py-16 text-[#111827] lg:py-20"
      >
        <div className="mx-auto max-w-[1240px] px-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#BA0C2F]">
            05 / OUR FACTORY
          </p>
          <h2 className="mt-2 font-display text-[36px] font-bold leading-[1.06] text-[#111827] lg:text-[42px]">
            A look inside our factory.
          </h2>
          <p className="mt-2.5 text-[14px] leading-[1.6] text-[#4B5563]">
            See where we build our instruments and SF₆ gas handling equipment.
          </p>

          <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-[1.28fr_0.92fr]">
            {/* Left: Large Industrial Park photo */}
            <figure className="flex flex-col">
              <div className="relative min-h-[280px] w-full flex-1 overflow-hidden bg-neutral-200 sm:min-h-[380px] lg:min-h-[460px]">
                <Image
                  src="/images/services/experience/factory/01-industrial-park.webp"
                  alt="Industrial Park — Our facilities and service vehicles at the industrial park"
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3.5">
                <h3 className="font-display text-[21px] font-bold leading-snug text-[#111827]">
                  Industrial Park
                </h3>
                <p className="mt-1 text-[13px] leading-[1.55] text-[#4B5563]">
                  Our facilities and service vehicles at the industrial park.
                </p>
              </figcaption>
            </figure>

            {/* Right: Two stacked workshop photos */}
            <div className="flex flex-col gap-6">
              <figure className="flex flex-col">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-200">
                  <Image
                    src="/images/services/experience/factory/02-instrument-production-line.webp"
                    alt="Instrument Production Line — Workstations for instrument production"
                    fill
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3">
                  <h3 className="font-display text-[20px] font-bold leading-snug text-[#111827]">
                    Instrument Production Line
                  </h3>
                  <p className="mt-1 text-[13px] leading-[1.55] text-[#4B5563]">
                    Workstations for instrument production.
                  </p>
                </figcaption>
              </figure>

              <figure className="flex flex-col">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-200">
                  <Image
                    src="/images/services/experience/factory/03-gas-handling-equipment-workshop.webp"
                    alt="Gas Handling Equipment Workshop — SF6 gas handling equipment on the workshop floor"
                    fill
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3">
                  <h3 className="font-display text-[20px] font-bold leading-snug text-[#111827]">
                    Gas Handling Equipment Workshop
                  </h3>
                  <p className="mt-1 text-[13px] leading-[1.55] text-[#4B5563]">
                    SF₆ gas handling equipment on the workshop floor.
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
