export interface ArticleSubsection {
  heading: string;
  paragraphs: string[];
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  subsections?: ArticleSubsection[];
}

export interface ArticleComparisonRow {
  compare: string;
  lookFor: string;
  whyItMatters: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleRelatedProduct {
  model: string;
  title: string;
  summary: string;
  image: string;
  href: string;
}

export type ArticleStatus = "published" | "draft";

export interface TechnicalArticleSummary {
  slug: string;
  status: ArticleStatus;
  publishedAt: string; // ISO date string, e.g. "2026-11-30"
  category: string;
  title: string;
  summary: string;
  coverImage?: string;
  href: string;
}

export interface TechnicalArticle {
  slug: string;
  status: ArticleStatus;
  publishedAt: string;
  breadcrumbLabel: string;
  title: string;
  category: string;
  summary: string;
  coverImage?: string;
  coverAlt: string;
  introParagraphs: string[];
  sections: ArticleSection[];
  comparisonSection: {
    heading: string;
    intro: string;
    rows: ArticleComparisonRow[];
    closingParagraphs: string[];
  };
  faqs: ArticleFaq[];
  closingContact: {
    prefix: string;
    email: string;
  };
  relatedProducts: ArticleRelatedProduct[];
  ctaCard: {
    heading: string;
    description: string;
  };
  technicalResources: Array<{ title: string; href: string }>;
  exploreEquipment: {
    description: string;
    href: string;
  };
}

export const technicalArticlesData: TechnicalArticle[] = [
  {
    slug: "sf6-gas-analyzer",
    status: "published",
    publishedAt: "2026-11-30",
    breadcrumbLabel: "SF6 Gas Analyzer",
    title: "SF6 Gas Analyzer: Key Functions for Utility Maintenance",
    category: "EQUIPMENT GUIDES",
    summary:
      "For utility maintenance, a practical SF6 gas analyzer combines reliable gas-quality measurement with controlled sampling, field-ready operation, and usable test records.",
    coverImage: "/images/services/articles/sf6-gas-analyzer-cover.webp",
    coverAlt: "SF6 Gas Analyzer: Key Functions for Utility Maintenance",
    introParagraphs: [
      "Utility crews often test several SF6 gas compartments during the same maintenance job. They may compare gas before and after treatment, move between multiple GIS bays, and repeat the same sampling process throughout the day. Inconsistent readings, poor sample handling, or incomplete test records make those comparisons harder and slow the work.",
      "For utility maintenance, a practical SF6 gas analyzer combines reliable gas-quality measurement with controlled sampling, field-ready operation, and usable test records. Those capabilities matter throughout SF6 gas handling, from the first gas check to final verification before reuse.",
    ],
    sections: [
      {
        heading: "Why Utility Maintenance Needs an SF6 Gas Analyzer",
        paragraphs: [
          "Pressure and gas density show whether a gas compartment is within its specified operating range, but neither establishes SF6 gas quality. Gas analysis provides the additional information technicians need when they evaluate the gas before recovery, after treatment, or before reuse.",
          "The test results help maintenance teams decide whether the gas requires treatment, further inspection, or additional verification. The analyzer therefore becomes part of the gas-quality control process throughout SF6 handling.",
        ],
      },
      {
        heading: "Measure the Main SF6 Gas Quality Parameters",
        paragraphs: [
          "Common utility measurements include SF6 purity or concentration, moisture or dew point, and relevant decomposition products. SF6 concentration shows the proportion of SF6 in the sampled gas. Moisture or dew point shows the moisture level in the gas. Decomposition-product measurements help identify signs of abnormal SF6 degradation.",
          "A multi-parameter analyzer reduces the need for separate instruments, repeated gas connections, and repeated sampling. One controlled sampling process can provide several measurements from the same gas compartment and shorten field testing. The useful measurement set depends on the maintenance task; extra channels add little value when the crew does not use the data.",
        ],
      },
      {
        heading: "Provide Accurate, Stable, and Repeatable Results",
        paragraphs: [
          "Measurement range and display resolution tell only part of the story. Accuracy, repeatability, measurement stability, sensor response, calibration status, and temperature compensation where applicable all affect the usefulness of field results.",
          "Repeatability matters when crews compare measurements taken at different stages of the job. A post-treatment reading has value only when technicians can compare it with the earlier result under similar test conditions. Instrument drift, unstable readings, or poor calibration can make small changes difficult to interpret.",
        ],
      },
      {
        heading: "Handle the Sample Gas Properly",
        paragraphs: [
          "Every SF6 analysis draws a gas sample from the compartment. How the analyzer handles that sample affects both gas loss and test consistency.",
        ],
        subsections: [
          {
            heading: "Reduce SF6 Loss During Sampling",
            paragraphs: [
              "A controlled recovery or return path keeps sampled SF6 inside the gas-handling process. Depending on the analyzer design, the sample may return to the gas compartment, move into an external storage container, or enter a connected recovery system.",
              "This feature becomes more valuable during repeated testing across several GIS compartments. Recovering the sampled gas reduces unnecessary SF6 loss and avoids releasing usable gas during routine analysis.",
            ],
          },
          {
            heading: "Maintain a Controlled Sampling Path",
            paragraphs: [
              "Measurement quality starts before the gas reaches the sensor. Residual gas, moisture, or air inside the sampling line can affect the next reading, especially when technicians move from one compartment to another.",
              "Proper line preparation helps keep test conditions consistent. Suitable hoses, secure couplings, clean adapters, and the preparation steps specified by the analyzer manufacturer reduce interference from the sampling path.",
            ],
          },
        ],
      },
      {
        heading: "Make Field Testing Practical for Maintenance Teams",
        paragraphs: [
          "Field usability depends on setup, transport, and operation at the switchgear. Utility technicians may carry the analyzer between GIS bays, work at several gas compartments, and test at locations where AC power is not available.",
          "Portability, battery operation, startup time, measurement time, display clarity, transport protection, and connection design all affect the pace of field work. An analyzer that connects quickly and moves easily between test points reduces unnecessary setup time. A clear operating sequence also helps crews avoid connection and measurement errors during repeated tests.",
        ],
      },
      {
        heading: "Store and Export Test Results",
        paragraphs: [
          "Each gas-analysis record needs a clear equipment or gas-compartment ID. The test date, measured parameters, and relevant treatment information provide the context needed to interpret the results later.",
          "Internal storage and a practical export method make those records easier to use in the maintenance program. Crews can compare earlier and current measurements, document treatment results, support SF6 reuse records, and review previous data when a gas compartment develops a later problem.",
        ],
      },
      {
        heading: "Verify SF6 Quality After Treatment",
        paragraphs: [
          "Gas treatment ends with a measurement, not an assumption. A pre-treatment test establishes the starting gas condition, and a post-treatment test shows whether the relevant parameters changed as expected.",
          "The final reuse decision comes from the measured results compared with the applicable IEC requirements, equipment specifications, and site procedures. On-site analysis gives the maintenance team the data needed to confirm gas quality before the SF6 returns to switchgear.",
        ],
      },
    ],
    comparisonSection: {
      heading: "How to Compare SF6 Gas Analyzers",
      intro:
        "A useful comparison focuses on the functions that affect measurement quality, field efficiency, sample handling, and long-term service needs.",
      rows: [
        {
          compare: "Measured parameters",
          lookFor:
            "SF6 purity, moisture/dew point, and required decomposition products",
          whyItMatters:
            "Reduces repeated sampling and the need for separate instruments",
        },
        {
          compare: "Measurement accuracy",
          lookFor: "Suitable accuracy for each measured parameter",
          whyItMatters:
            "Supports reliable gas-condition and treatment decisions",
        },
        {
          compare: "Repeatability and stability",
          lookFor: "Consistent readings under comparable conditions",
          whyItMatters: "Makes results easier to compare during maintenance",
        },
        {
          compare: "Measurement time",
          lookFor: "Practical response and test time",
          whyItMatters:
            "Improves efficiency when testing multiple gas compartments",
        },
        {
          compare: "Sample gas handling",
          lookFor: "Recovery, return, or controlled collection",
          whyItMatters: "Reduces unnecessary SF6 loss",
        },
        {
          compare: "Sampling system",
          lookFor:
            "Suitable hoses, couplings, adapters, and a controlled gas path",
          whyItMatters:
            "Reduces interference from air, moisture, and residual gas",
        },
        {
          compare: "Portability",
          lookFor: "Practical size, weight, and transport protection",
          whyItMatters: "Makes testing easier across GIS bays and substations",
        },
        {
          compare: "Power supply",
          lookFor: "Battery operation suited to field work",
          whyItMatters: "Supports testing where AC power is unavailable",
        },
        {
          compare: "Data storage and export",
          lookFor: "Internal records and a practical export method",
          whyItMatters:
            "Supports maintenance history and result comparison",
        },
        {
          compare: "Calibration and service",
          lookFor:
            "Clear calibration requirements and available service support",
          whyItMatters: "Maintains long-term measurement reliability",
        },
        {
          compare: "Sensor maintenance",
          lookFor: "Serviceable sensors and technical support",
          whyItMatters: "Helps reduce analyzer downtime",
        },
        {
          compare: "Field operation",
          lookFor: "Clear display and practical connection process",
          whyItMatters: "Reduces setup time and operating difficulty",
        },
        {
          compare: "Post-treatment verification",
          lookFor:
            "Ability to measure the parameters required by the applicable reuse criteria",
          whyItMatters:
            "Supports the final decision before refilling or reuse",
        },
      ],
      closingParagraphs: [
        "The analyzer with the longest specification list is not automatically the best choice. The best fit matches the required measurements, sampling method, field conditions, and maintenance workflow.",
        "For utility maintenance, measurement performance is only one part of selecting an SF6 gas analyzer. Sample handling, field operation, data management, and post-treatment verification determine how well the instrument works throughout the SF6 handling process.",
      ],
    },
    faqs: [
      {
        question: "How often does an SF6 gas analyzer need calibration?",
        answer:
          "Calibration intervals depend on the analyzer, sensor technology, frequency of use, and manufacturer requirements. Follow the manufacturer’s recommended schedule.",
      },
      {
        question:
          "Can one SF6 gas analyzer be used for different GIS compartments?",
        answer:
          "Yes. Prepare the sampling line correctly between tests so residual gas, moisture, or air does not affect the next measurement.",
      },
      {
        question:
          "Can results from different SF6 gas analyzers be compared directly?",
        answer:
          "Not always. Reliable comparison requires compatible measurement methods, units, calibration conditions, and sampling procedures.",
      },
      {
        question:
          "Is a multi-parameter SF6 analyzer better than separate instruments?",
        answer:
          "It depends on the maintenance task. A multi-parameter analyzer reduces instruments, connections, and sampling steps, while a dedicated instrument may suit a single measurement better.",
      },
    ],
    closingContact: {
      prefix:
        "For information about SF6 gas analyzers and gas-handling equipment for utility maintenance, contact",
      email: "sales@sf6relations.com",
    },
    relatedProducts: [
      {
        model: "SA-914",
        title: "SA-914 SF6 Gas Comprehensive Analyzer",
        summary:
          "Portable 8-in-1 analyzer for SF6 purity, dew point, and key decomposition products.",
        image: "/images/services/equipment/sa-914/01-card.png",
        href: "/equipment/sa-914",
      },
      {
        model: "SA-915",
        title: "SA-915 Smart SF6 Gas Analyzer",
        summary:
          "Multi-parameter analyzer with selectable channels and Wi-Fi, USB, and LAN access.",
        image: "/images/services/equipment/sa-915/01-card.png",
        href: "/equipment/sa-915",
      },
    ],
    ctaCard: {
      heading: "Need Help Choosing an SF6 Gas Analyzer?",
      description:
        "Tell us your required parameters, application, and test conditions.",
    },
    technicalResources: [
      {
        title: "Why SF6 Gas Analysis Comes First in Gas Handling",
        href: "#",
      },
      {
        title: "What Should You Check After SF6 Refilling?",
        href: "#",
      },
      {
        title: "Understanding SF6 Moisture Measurements",
        href: "#",
      },
      {
        title: "Checking SF6 Quality Before Reuse",
        href: "#",
      },
    ],
    exploreEquipment: {
      description:
        "Find SF6 analyzers and equipment for utility maintenance.",
      href: "/equipment?category=gas-analysis",
    },
  },
];

export const ARTICLES_PER_PAGE = 9;
export const LATEST_ARTICLES_LIMIT = 4;

export function isArticlePublishedNow(
  article: { status: ArticleStatus; publishedAt: string },
  now: Date = new Date()
): boolean {
  if (article.status !== "published") return false;
  const publishedTime = Date.parse(article.publishedAt);
  if (Number.isNaN(publishedTime)) return false;
  return publishedTime <= now.getTime();
}

export function getTechnicalArticleBySlug(
  slug: string,
  now: Date = new Date()
): TechnicalArticle | undefined {
  const normalized = slug.trim().toLowerCase();
  return technicalArticlesData.find(
    (a) => a.slug === normalized && isArticlePublishedNow(a, now)
  );
}

export function getAllTechnicalArticleSlugs(now: Date = new Date()): string[] {
  return filterAndSortPublishedArticles(technicalArticlesData, now).map(
    (a) => a.slug
  );
}

export function formatArticleDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function filterAndSortPublishedArticles<
  T extends { slug: string; status: ArticleStatus; publishedAt: string },
>(articles: readonly T[], now: Date = new Date()): T[] {
  const published = articles.filter((article) =>
    isArticlePublishedNow(article, now)
  );

  const sorted = [...published].sort((a, b) => {
    const timeB = Date.parse(b.publishedAt);
    const timeA = Date.parse(a.publishedAt);
    if (timeB !== timeA) return timeB - timeA;
    return a.slug.localeCompare(b.slug);
  });

  const seen = new Set<string>();
  const unique: T[] = [];
  for (const article of sorted) {
    const key = article.slug.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    unique.push(article);
  }

  return unique;
}

export function selectLatestPublishedArticles<
  T extends { slug: string; status: ArticleStatus; publishedAt: string },
>(
  articles: readonly T[],
  limit: number = LATEST_ARTICLES_LIMIT,
  now: Date = new Date()
): T[] {
  if (limit <= 0) return [];
  return filterAndSortPublishedArticles(articles, now).slice(0, limit);
}

export function paginateArticles<T>(
  items: readonly T[],
  page: number,
  perPage: number = ARTICLES_PER_PAGE
) {
  const totalItems = items.length;
  const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / perPage);
  const showPagination = totalItems > perPage;
  const currentPage =
    totalPages === 0 ? 1 : Math.min(Math.max(1, Math.floor(page)), totalPages);
  const start = (currentPage - 1) * perPage;
  return {
    items: items.slice(start, start + perPage),
    totalItems,
    totalPages,
    currentPage,
    showPagination,
  };
}

export function getLocalPublishedArticleSummaries(
  now: Date = new Date()
): TechnicalArticleSummary[] {
  return filterAndSortPublishedArticles(technicalArticlesData, now).map(
    (a) => ({
      slug: a.slug,
      status: a.status,
      publishedAt: a.publishedAt,
      category: a.category,
      title: a.title,
      summary: a.summary,
      coverImage: a.coverImage,
      href: `/technical-exchange/${a.slug}`,
    })
  );
}
