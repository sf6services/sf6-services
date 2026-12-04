import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { GetServiceView } from "@/components/get-service/get-service-view";

export const metadata: Metadata = {
  title: "Get Service | Tell Us About Your SF6 Project",
  description:
    "Tell us what you need. Get equipment advice, SF6 gas handling service support, and a quotation from the SSS team.",
  alternates: { canonical: `${siteConfig.site_domain}/get-service` },
};

export default async function GetServicePage({
  searchParams,
}: {
  searchParams?: Promise<{ product?: string }>;
}) {
  const resolved = await searchParams;
  return <GetServiceView initialProduct={resolved?.product} />;
}
