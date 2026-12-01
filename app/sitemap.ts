import type { MetadataRoute } from "next";
import { PRESTATIONS_LIST, DECORATION_EVENT_TYPES } from "@/data/prestations";
import { CATEGORY_SECTIONS } from "@/data/catalog-products";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://nguendaevent.vercel.app";
  const now = new Date();

  const prestationRoutes: MetadataRoute.Sitemap = PRESTATIONS_LIST.map((item) => ({
    url: `${baseUrl}/prestations/${item.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const catalogueCategoryRoutes: MetadataRoute.Sitemap = CATEGORY_SECTIONS.map((sec) => ({
    url: `${baseUrl}/catalogue/${sec.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/prestations`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...prestationRoutes,
    {
      url: `${baseUrl}/catalogue`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...catalogueCategoryRoutes,
    {
      url: `${baseUrl}/galerie`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/devis`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/mentions-legales`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/conditions-de-location`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...DECORATION_EVENT_TYPES.map((event) => ({
      url: `${baseUrl}/prestations/evenement/${event.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
