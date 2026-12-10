import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  equipmentCategories,
  equipmentProducts,
  getEquipmentBySlug,
} from "@/lib/equipment-products";

describe("Equipment 25-product catalog integrity", () => {
  it("contains all 25 unique products including SH-6300N and renamed models", () => {
    expect(equipmentProducts).toHaveLength(25);

    const slugs = equipmentProducts.map((p) => p.slug);
    const models = equipmentProducts.map((p) => p.model);
    expect(new Set(slugs).size).toBe(25);
    expect(new Set(models).size).toBe(25);

    const expectedModels = [
      "SR-S604",
      "SR-6151",
      "SR-6152",
      "SR-630",
      "SP-617H",
      "SH-6120",
      "SH-660",
      "SH-680J",
      "SH-6150J",
      "SH-6300N",
      "SV-S",
      "SF-JFC+",
      "SF-AS2",
      "SA-912",
      "SA-913",
      "SA-914",
      "SA-915",
      "LD-32",
      "LM-1000",
      "SD-01",
      "SD-100P",
      "SD-100PT",
      "SD-1100P",
      "SD-1100P-W",
      "SC-JFP",
    ];
    for (const model of expectedModels) {
      expect(models).toContain(model);
    }

    const obsoleteSlugs = [
      "sr-s10",
      "sr-051",
      "sr-151",
      "sr-391",
      "sp-50h",
      "sh-1000",
      "sh-1001",
      "sh-101j",
      "sh-300j",
    ];
    for (const oldSlug of obsoleteSlugs) {
      expect(getEquipmentBySlug(oldSlug)).toBeUndefined();
    }
  });

  it("ensures every product has valid category and existing image files on disk", () => {
    const validCatSlugs = new Set(equipmentCategories.map((c) => c.slug));
    for (const product of equipmentProducts) {
      expect(validCatSlugs.has(product.categorySlug)).toBe(true);
      expect(product.images.length).toBeGreaterThanOrEqual(1);
      expect(
        existsSync(join(process.cwd(), "public", product.cardImage))
      ).toBe(true);
      for (const img of product.images) {
        expect(existsSync(join(process.cwd(), "public", img.src))).toBe(true);
      }
    }
  });
});
