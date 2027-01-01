import type { MetadataRoute } from "next";
import { getAllCitySlugs, getCitiesForService } from "@/content/cities";
import { equipmentSpecialtyPaths } from "@/content/equipment-seo";
import { leakDetectionSlug } from "@/content/leak-detection";
import { renovationSlug } from "@/content/renovations";
import { getAllServiceSlugs } from "@/content/services";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.urls.site;
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    {
      url: `${base}/services/${renovationSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${base}/services/${leakDetectionSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    {
      url: `${base}/services/pool-repair`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    { url: `${base}/areas`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/partners`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/gallery`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/warranty`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    {
      url: `${base}/pool-startup-guide`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/resources/austin-pool-hard-water`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    },
    {
      url: `${base}/resources/pool-leak-or-evaporation`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    },
    {
      url: `${base}/resources/sample-pool-inspection-report`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    { url: `${base}/llms.txt`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
  ];

  const servicePages = getAllServiceSlugs()
    .filter((slug) => slug !== renovationSlug && slug !== leakDetectionSlug)
    .map((slug) => ({
      url: `${base}/services/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  const renovationCityPages = getAllCitySlugs().map((city) => ({
    url: `${base}/services/${renovationSlug}/${city}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const leakCityPages = getCitiesForService(leakDetectionSlug).map((city) => ({
    url: `${base}/services/${leakDetectionSlug}/${city.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: city.slug === "austin" ? 0.9 : 0.85,
  }));

  const otherCityServicePages = getAllServiceSlugs()
    .filter((slug) => slug !== renovationSlug && slug !== leakDetectionSlug)
    .flatMap((slug) =>
      getCitiesForService(slug).map((city) => ({
        url: `${base}/services/${slug}/${city.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.75,
      })),
    );

  const areaPages = getAllCitySlugs().map((city) => ({
    url: `${base}/areas/${city}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const equipmentSpecialtyPages = Object.values(equipmentSpecialtyPaths).map(
    (path) => ({
      url: `${base}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    }),
  );

  return [
    ...staticPages,
    ...servicePages,
    ...equipmentSpecialtyPages,
    ...renovationCityPages,
    ...leakCityPages,
    ...otherCityServicePages,
    ...areaPages,
  ];
}
