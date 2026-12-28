import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  equipmentCategories,
  equipmentProducts,
  getEquipmentBySlug,
} from "@/lib/equipment-products";

describe("Equipment 26-product catalog integrity", () => {
  it("contains all 26 unique products matching the final model lineup", () => {
    expect(equipmentProducts).toHaveLength(26);

    const slugs = equipmentProducts.map((p) => p.slug);
    const models = equipmentProducts.map((p) => p.model);
    expect(new Set(slugs).size).toBe(26);
    expect(new Set(models).size).toBe(26);

    const expectedModels = [
      "SR-S10",
      "EQR050",
      "EQR052",
      "EQR053",
      "SP-50H",
      "EQH601",
      "EQH602",
      "EQH603",
      "EQH604",
      "EQH605",
      "EQR058",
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
      "sr-s604",
      "sr-051",
      "sr-6151",
      "sr-151",
      "sr-6152",
      "sr-391",
      "sr-630",
      "sp-617h",
      "sh-1000",
      "sh-6120",
      "sh-1001",
      "sh-660",
      "sh-101j",
      "sh-680j",
      "sh-300j",
      "sh-6150j",
      "sh-6300n",
    ];
    for (const oldSlug of obsoleteSlugs) {
      expect(getEquipmentBySlug(oldSlug)).toBeUndefined();
    }
  });

  it("matches SD-1100P (Wired) and SD-1100P-W (Battery-Powered Wireless) correctly", () => {
    const wired = getEquipmentBySlug("sd-1100p");
    const wireless = getEquipmentBySlug("sd-1100p-w");
    expect(wired?.name).toBe("Wired SF6 Gas Density Sensor");
    expect(wired?.images).toHaveLength(4);
    expect(wireless?.name).toBe("Battery-Powered Wireless SF6 Gas Density Sensor");
    expect(wireless?.images).toHaveLength(2);
  });

  it("ensures every product has valid category, existing image files, and PDF brochure on disk", () => {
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
      expect(product.brochureUrl).toBe(`/brochures/${product.slug}.pdf`);
      expect(
        existsSync(join(process.cwd(), "public", product.brochureUrl!))
      ).toBe(true);
    }
  });
});
