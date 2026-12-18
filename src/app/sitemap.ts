import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";
import { SERVICES } from "@/lib/data/services";
import { ARTICLES } from "@/lib/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/articles", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/ip-guide", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/team", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/faq", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.85, changeFrequency: "monthly" as const },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const route of staticRoutes) {
    const enUrl = `${SITE_CONFIG.domain}${route.path === "/" ? "" : route.path}`;
    const idUrl = `${SITE_CONFIG.domain}/id${route.path === "/" ? "" : route.path}`;

    entries.push({
      url: enUrl || SITE_CONFIG.domain,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: { languages: { en: enUrl || SITE_CONFIG.domain, id: idUrl } },
    });

    entries.push({
      url: idUrl,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: Math.max(0.7, Number((route.priority - 0.05).toFixed(2))),
      alternates: { languages: { en: enUrl || SITE_CONFIG.domain, id: idUrl } },
    });
  }

  for (const service of SERVICES) {
    const enUrl = `${SITE_CONFIG.domain}/services/${service.slug}`;
    const idUrl = `${SITE_CONFIG.domain}/id/services/${service.slug}`;

    entries.push({
      url: enUrl,
      lastModified: now,
      changeFrequency: "monthly",
      priority: service.category === "core" ? 0.85 : 0.78,
      alternates: { languages: { en: enUrl, id: idUrl } },
    });

    entries.push({
      url: idUrl,
      lastModified: now,
      changeFrequency: "monthly",
      priority: service.category === "core" ? 0.8 : 0.74,
      alternates: { languages: { en: enUrl, id: idUrl } },
    });
  }

  for (const article of ARTICLES) {
    const enUrl = `${SITE_CONFIG.domain}/articles/${article.slug}`;
    const idUrl = `${SITE_CONFIG.domain}/id/articles/${article.slug}`;
    const lastMod = new Date(article.updatedAt);

    entries.push({
      url: enUrl,
      lastModified: lastMod,
      changeFrequency: "monthly",
      priority: 0.85,
      alternates: { languages: { en: enUrl, id: idUrl } },
    });

    entries.push({
      url: idUrl,
      lastModified: lastMod,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: { languages: { en: enUrl, id: idUrl } },
    });
  }

  return entries;
}
