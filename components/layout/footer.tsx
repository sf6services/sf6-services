"use client";

import Image from "next/image";
import Link from "@/components/i18n/link";
import { mainMenu, menuLabel } from "@/menu.config";
import { siteConfig } from "@/site.config";

const exploreLinks = Object.entries(mainMenu).map(([key, href]) => ({
  key,
  href,
  label: menuLabel(key),
}));

export function Footer() {
  return (
    <footer className="bg-[#1a0306] text-white">
      <div className="mx-auto max-w-[1160px] px-6 pt-14 pb-8 lg:px-8">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-[1.25fr_1fr_1fr]">
          {/* Brand column */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center justify-center bg-white p-1.5 shadow-sm transition hover:opacity-95"
              aria-label={siteConfig.site_name}
            >
              <Image
                src={siteConfig.brand.footerLogoPath}
                alt="SSS Square Logo"
                width={64}
                height={64}
                className="h-12 w-12 object-contain sm:h-14 sm:w-14"
              />
            </Link>

            <h2 className="mt-5 font-display text-[20px] font-bold uppercase tracking-[0.02em] text-white">
              ONE SERVICE. THREE GOALS.
            </h2>
            <p className="mt-2 text-[12px] leading-relaxed text-white/75">
              Higher Efficiency. Lower Costs. Fewer Emissions.
            </p>
          </div>

          {/* Explore column */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">
              EXPLORE
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-white/90">
              {exploreLinks.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="transition hover:text-white hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in touch column */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">
              GET IN TOUCH
            </h3>
            <p className="mt-4 max-w-[230px] text-[13px] leading-relaxed text-white/85">
              Tell us what you need for your SF6 project.
            </p>
            <div className="mt-5">
              <Link
                href="/contact"
                className="inline-flex min-w-[162px] items-center justify-between gap-4 bg-white px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition hover:bg-neutral-100"
              >
                <span className="whitespace-nowrap">REQUEST SERVICE</span>
                <span aria-hidden="true" className="text-[#9e1624]">
                  &raquo;
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-5 text-[11px] text-white/55 sm:flex-row sm:items-center">
          <p>
            &copy; {siteConfig.footer.copyrightYears} {siteConfig.footer.copyrightName}
          </p>
          <Link
            href="/privacy-policy"
            className="transition hover:text-white hover:underline underline-offset-4"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
