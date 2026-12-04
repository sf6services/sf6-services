import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { siteConfig } from "@/site.config";
import {
  getAllEquipmentSlugs,
  getEquipmentBySlug,
} from "@/lib/equipment-products";
import { ProductDetailView } from "@/components/equipment/product-detail-view";

export function generateStaticParams() {
  return getAllEquipmentSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getEquipmentBySlug(slug);
  if (!product) {
    return { title: "Equipment Not Found" };
  }

  return {
    title: `Equipment — ${product.model} Product Detail`,
    description: `${product.model} ${product.name}. ${product.summary}`,
    alternates: {
      canonical: `${siteConfig.site_domain}/equipment/${product.slug}`,
    },
    openGraph: {
      title: `${product.model} — ${product.name}`,
      description: product.summary,
      url: `${siteConfig.site_domain}/equipment/${product.slug}`,
      images: product.images[0]
        ? [{ url: product.images[0].src, alt: product.images[0].alt }]
        : undefined,
    },
  };
}

export default async function EquipmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getEquipmentBySlug(slug);

  if (!product) {
    notFound();
  }

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.model} ${product.name}`,
    sku: product.model,
    category: product.category,
    description: product.summary,
    image: product.images.map((img) => `${siteConfig.site_domain}${img.src}`),
    brand: {
      "@type": "Brand",
      name: siteConfig.brand.legalName,
    },
    url: `${siteConfig.site_domain}/equipment/${product.slug}`,
  };

  return (
    <>
      <Script
        id={`product-schema-${product.slug}`}
        type="application/ld+json"
      >
        {JSON.stringify(productSchema)}
      </Script>
      <ProductDetailView product={product} />
    </>
  );
}
