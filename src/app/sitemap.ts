import type { MetadataRoute } from "next";
import { insightArticles, getInsightPath } from "@/content/insights";
import {
  getResearchEditionPath,
  researchEditions
} from "@/content/research";
import { siteUrl } from "@/lib/utils";

// One entry per static route. Bump lastModified whenever a page's copy changes,
// otherwise the sitemap tells Google nothing moved and the re-crawl signal is weaker.
const routes: Array<{
  path: string;
  lastModified: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
}> = [
  { path: "", lastModified: "2026-12-08", changeFrequency: "weekly", priority: 1 },
  { path: "/services", lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.85 },
  { path: "/work", lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.75 },
  { path: "/work/calm-authority-ai-search", lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.7 },
  { path: "/last30days", lastModified: "2026-09-29", changeFrequency: "monthly", priority: 0.85 },
  { path: "/press", lastModified: "2026-10-19", changeFrequency: "weekly", priority: 0.8 },
  { path: "/about", lastModified: "2026-12-09", changeFrequency: "monthly", priority: 0.75 },
  { path: "/insights", lastModified: "2026-08-09", changeFrequency: "weekly", priority: 0.75 },
  { path: "/contact", lastModified: "2026-12-09", changeFrequency: "monthly", priority: 0.75 },
  { path: "/privacy", lastModified: "2026-10-11", changeFrequency: "monthly", priority: 0.75 },
  { path: "/research/hnw-uhnw-2026", lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.8 },
  { path: "/research/data-usage", lastModified: "2026-08-22", changeFrequency: "monthly", priority: 0.4 }
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: new Date(route.lastModified),
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));

  const insightRoutes = insightArticles.map((article) => ({
    url: `${siteUrl}${getInsightPath(article)}`,
    lastModified: new Date(article.updated),
    changeFrequency: "monthly" as const,
    priority: 0.7
  }));

  const publishedResearchEditions = researchEditions.filter(
    (edition) => edition.publicationStatus === "published" || edition.publicationStatus === "corrected"
  );
  const researchRoutes = [
    ...(publishedResearchEditions.length
      ? [
          {
            url: `${siteUrl}/research`,
            lastModified: new Date(
              publishedResearchEditions
                .map(
                  (edition) =>
                    edition.pageUpdatedAt ??
                    edition.correctedAt ??
                    edition.publishedAt ??
                    edition.preparedForReview
                )
                .concat("2026-12-09")
                .sort()
                .at(-1) ?? "2026-07-30"
            ),
            changeFrequency: "monthly" as const,
            priority: 0.8
          }
        ]
      : []),
    ...publishedResearchEditions.map((edition) => ({
      url: `${siteUrl}${getResearchEditionPath(edition)}`,
      lastModified: new Date(
        edition.pageUpdatedAt ?? edition.correctedAt ?? edition.publishedAt ?? edition.preparedForReview
      ),
      changeFrequency: "monthly" as const,
      priority: 0.8
    }))
  ];

  const lawBenchmarkRoute = {
    url: `${siteUrl}/research/uk-law-2026`,
    lastModified: new Date("2026-10-13T06:09:25Z"),
    changeFrequency: "monthly" as const,
    priority: 0.8
  };

  const sportsLawBenchmarkRoute = {
    url: `${siteUrl}/research/uk-sports-law-2026`,
    lastModified: new Date("2026-09-30"),
    changeFrequency: "monthly" as const,
    priority: 0.8
  };

  return [
    ...staticRoutes,
    ...insightRoutes,
    ...researchRoutes,
    sportsLawBenchmarkRoute,
    lawBenchmarkRoute
  ];
}
