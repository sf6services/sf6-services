import { describe, expect, it } from "vitest";
import type { TechnicalArticleSummary } from "@/lib/technical-articles";
import {
  buildHomeLatestBlogSlots,
  HOME_BLOG_PLACEHOLDERS,
} from "@/components/home/latest-blog-helpers";

function makeSummary(index: number, date: string): TechnicalArticleSummary {
  return {
    slug: `post-${index}`,
    status: "published",
    publishedAt: date,
    category: "EQUIPMENT GUIDES",
    title: `Real Article ${index}`,
    summary: `Summary ${index}`,
    coverImage: `/images/services/articles/post-${index}.webp`,
    href: `/technical-exchange/post-${index}`,
  };
}

describe("Home Latest Blog slot builder", () => {
  it("fills all 4 slots with Coming soon placeholders when 0 articles exist", () => {
    const slots = buildHomeLatestBlogSlots([]);
    expect(slots).toHaveLength(4);
    expect(slots.every((s) => s.kind === "placeholder")).toBe(true);
    expect(slots.map((s) => s.image)).toEqual(
      HOME_BLOG_PLACEHOLDERS.map((p) => p.image)
    );
  });

  it("places 1 real article first and keeps 3 non-clickable Coming soon placeholders behind it", () => {
    const real = makeSummary(1, "2026-11-30");
    const slots = buildHomeLatestBlogSlots([real]);

    expect(slots).toHaveLength(4);
    expect(slots[0]).toMatchObject({
      kind: "article",
      id: "post-1",
      category: "EQUIPMENT GUIDES",
      title: "Real Article 1",
      href: "/technical-exchange/post-1",
      image: "/images/services/articles/post-1.webp",
    });

    for (let i = 1; i < 4; i++) {
      expect(slots[i]).toEqual({
        kind: "placeholder",
        id: HOME_BLOG_PLACEHOLDERS[i].id,
        image: HOME_BLOG_PLACEHOLDERS[i].image,
        alt: HOME_BLOG_PLACEHOLDERS[i].alt,
        label: "Coming soon",
      });
    }
  });

  it("progressively replaces placeholders as 2nd, 3rd, and 4th articles are published", () => {
    const two = buildHomeLatestBlogSlots([
      makeSummary(2, "2026-12-01"),
      makeSummary(1, "2026-11-30"),
    ]);
    expect(two.map((s) => s.kind)).toEqual([
      "article",
      "article",
      "placeholder",
      "placeholder",
    ]);

    const three = buildHomeLatestBlogSlots([
      makeSummary(3, "2026-12-02"),
      makeSummary(2, "2026-12-01"),
      makeSummary(1, "2026-11-30"),
    ]);
    expect(three.map((s) => s.kind)).toEqual([
      "article",
      "article",
      "article",
      "placeholder",
    ]);
  });

  it("shows only the latest 4 real articles with zero placeholders when 4 or more articles exist", () => {
    const six = Array.from({ length: 6 }, (_, i) =>
      makeSummary(6 - i, `2026-11-${String(30 - i).padStart(2, "0")}`)
    );
    const slots = buildHomeLatestBlogSlots(six);

    expect(slots).toHaveLength(4);
    expect(slots.every((s) => s.kind === "article")).toBe(true);
    expect(slots.map((s) => s.id)).toEqual([
      "post-6",
      "post-5",
      "post-4",
      "post-3",
    ]);
  });
});
