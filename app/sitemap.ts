import type { MetadataRoute } from "next";
import { getBlogCategories, getPostIndex } from "@/lib/blogs";
import { cases } from "@/lib/cases";
import { SITE_URL } from "@/lib/site";
import { OFFICE_PAGE, servicePages } from "@/lib/service-pages";

// New posts appear here as soon as WordPress calls /api/revalidate; the daily
// refresh below is the fallback.
export const revalidate = 86400; // once a day; WordPress triggers instant updates via /api/revalidate

const pages: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  ...[
    "/services",
    ...servicePages.map((s) => `/services/${s.slug}`),
    OFFICE_PAGE,
    "/about",
    "/how-it-works",
    "/contact",
    "/blog",
    "/careers",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
    "/cookie-policy",
  ].map((path) => ({ path, priority: 0.9, changeFrequency: "weekly" as const })),
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories] = await Promise.all([
    getPostIndex(),
    getBlogCategories(),
  ]);
  // An empty list means the CMS failed; throwing keeps the last good sitemap
  // instead of caching one with every blog post missing.
  if (!posts.length) throw new Error("Sitemap: no posts returned from the CMS");

  return [
    ...pages.map((p) => ({
      url: `${SITE_URL}${p.path}`,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/${post.slug}`,
      lastModified: post.modifiedDate > post.publishedDate ? post.modifiedDate : post.publishedDate,
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
    ...categories.map((c) => ({
      url: `${SITE_URL}/category/${c.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...cases.filter((c) => !c.hidden).map((c) => ({
      url: `${SITE_URL}/work/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
