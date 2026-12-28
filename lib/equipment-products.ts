import rawProducts from "./equipment-products.data.json";

export interface EquipmentImage {
  src: string;
  alt: string;
}

export interface KeySpecification {
  name: string;
  value: string;
}

export interface OverviewBlock {
  type: "heading" | "paragraph";
  text: string;
}

export interface SpecificationGroup {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface EquipmentFaq {
  question: string;
  answer: string;
}

export interface EquipmentCategory {
  label: string;
  slug: string;
}

export interface EquipmentProduct {
  slug: string;
  model: string;
  name: string;
  category: string;
  categorySlug: string;
  categoryOrder: number;
  tag: string;
  summary: string;
  cardImage: string;
  brochureUrl?: string;
  brochureFileName?: string;
  images: EquipmentImage[];
  keySpecifications: KeySpecification[];
  overview: OverviewBlock[];
  applications: string[];
  features: string[];
  specificationGroups: SpecificationGroup[];
  specificationNotes: string[];
  faqs: EquipmentFaq[];
}

export const equipmentProducts: EquipmentProduct[] =
  rawProducts as EquipmentProduct[];

export const equipmentCategories: readonly EquipmentCategory[] = [
  { label: "Recovery & treatment", slug: "recovery-treatment" },
  { label: "Evacuation & refilling", slug: "evacuation-refilling" },
  { label: "Gas analysis", slug: "gas-analysis" },
  { label: "Leak detection", slug: "leak-detection" },
  { label: "Density monitoring", slug: "density-monitoring" },
  { label: "Connections", slug: "connections" },
] as const;

export function getEquipmentBySlug(slug: string): EquipmentProduct | undefined {
  const normalized = slug.trim().toLowerCase();
  return equipmentProducts.find((p) => p.slug === normalized);
}

export function getAllEquipmentSlugs(): string[] {
  return equipmentProducts.map((p) => p.slug);
}

export function resolveCategorySlug(input?: string): string {
  if (!input) return "";
  const normalized = input.trim().toLowerCase();
  const match = equipmentCategories.find(
    (c) =>
      c.slug === normalized || c.label.toLowerCase() === normalized
  );
  return match?.slug ?? "";
}
