import Image from "next/image";
import { siteConfig } from "@/site.config";
import { PageHero } from "@/components/layout/page-hero";
import { GetServiceForm } from "./get-service-form";

interface GetServiceViewProps {
  initialProduct?: string;
}

const helpfulDetails = [
  "GIS, circuit breaker or other application",
  "Required flow or processing capacity",
  "Gas condition and target process",
  "Project location and expected schedule",
];

export function GetServiceView({ initialProduct }: GetServiceViewProps) {
  return (
    <div className="font-commissioner flex min-h-[1024px] flex-col bg-[#F4F4F5] text-[#1E1B1C]">
      {/* ================================================================
          HERO SECTION (Shared PageHero — #6D1321 baseline)
      ================================================================ */}
      <PageHero
        breadcrumbItems={[
          { label: "Services", href: "/" },
          { label: "Get Service" },
        ]}
        title={
          <>
            <span className="block">LET&rsquo;S TALK ABOUT</span>
            <span className="block">YOUR SF6 PROJECT.</span>
          </>
        }
        subtitle="Tell us what you need. Get equipment advice, service support, and a quotation."
        media={
          <div
            className="relative aspect-[16/9] w-full overflow-hidden"
            style={{
              clipPath: "polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)",
            }}
          >
            <Image
              src="/images/services/get-service/hero.png"
              alt="SF6 mobile gas handling service trucks and technicians at a substation"
              fill
              priority
              sizes="(min-width: 1024px) 680px, 100vw"
              className="h-full w-full object-cover object-center"
            />
          </div>
        }
      />

      {/* ================================================================
          MAIN BODY: 12-col grid (Left 5 Contact Info + Right 7 Inquiry Form)
      ================================================================ */}
      <section className="flex-1 bg-[#F4F4F5]">
        <div className="mx-auto max-w-[1280px] px-[24px] py-[48px]">
          <div className="grid grid-cols-1 items-start gap-[32px] lg:grid-cols-12">
            {/* Left 5 cols: Dark Burgundy Contact Info Card */}
            <aside className="flex flex-col gap-[24px] rounded-[12px] bg-[#1A0408] p-[32px] text-white lg:col-span-5">
              <div className="flex flex-col gap-[4px]">
                <p className="text-[11px] font-bold uppercase leading-[16px] tracking-[0.75px] text-[#F3DADC]">
                  GET IN TOUCH
                </p>
                <h2 className="font-display text-[28px] font-bold uppercase leading-[34px] text-white lg:text-[24px] lg:leading-[30px]">
                  Contact info
                </h2>
                <p className="mt-[4px] text-[14px] font-normal leading-[20px] text-[#F3DADC]">
                  Contact our team for equipment details, service planning,
                  configuration advice, and a quotation.
                </p>
              </div>

              {/* Contact rows with #6D1321 top, bottom, and inner dividers */}
              <div className="divide-y divide-[#6D1321] border-y border-[#6D1321]">
                <div className="flex flex-col gap-[4px] py-[16px]">
                  <span className="text-[14px] font-semibold leading-[20px] text-white">
                    Location
                  </span>
                  <span className="text-[14px] font-normal leading-[20px] text-[#F3DADC]">
                    Zhengzhou, Henan, China
                  </span>
                </div>

                <div className="flex flex-col gap-[4px] py-[16px]">
                  <span className="text-[14px] font-semibold leading-[20px] text-white">
                    WhatsApp / Phone
                  </span>
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="w-fit text-[14px] font-normal leading-[20px] text-[#F3DADC] transition hover:text-white hover:underline"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </div>

                <div className="flex flex-col gap-[4px] py-[16px]">
                  <span className="text-[14px] font-semibold leading-[20px] text-white">
                    Email
                  </span>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="w-fit text-[14px] font-normal leading-[20px] text-[#F3DADC] transition hover:text-white hover:underline"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              {/* Helpful details to include */}
              <div>
                <h3 className="text-[16px] font-bold leading-[22px] text-white">
                  Helpful details to include
                </h3>
                <ul className="mt-[12px] flex flex-col gap-[8px]">
                  {helpfulDetails.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-[8px] text-[14px] font-normal leading-[20px] text-[#F3DADC]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[8px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#BA0C2F]"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Right 7 cols: White Inquiry Form Card */}
            <div className="flex flex-col gap-[24px] rounded-[12px] border border-[#E4E2E3] bg-white p-[32px] shadow-sm lg:col-span-7">
              <div>
                <h2 className="font-display text-[28px] font-bold uppercase leading-[34px] text-[#6D1321] lg:text-[36px] lg:leading-[42px]">
                  Tell Us About Your Project
                </h2>
                <p className="mt-[4px] text-[14px] font-normal leading-[20px] text-[#625D5E]">
                  Send a few details so we can review your requirements.
                </p>
              </div>

              <GetServiceForm initialProduct={initialProduct} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
