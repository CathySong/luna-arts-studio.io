import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site-url";
import { blogArticles } from "@/config/blog-articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteUrl();

  return [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${baseUrl}/art-classes`, changeFrequency: "weekly", priority: 0.9 },
    ...["kids-art-classes", "drawing-classes", "painting-classes", "teen-art-programs", "digital-art-classes", "sewing-classes"].map((path) => ({ url: `${baseUrl}/${path}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${baseUrl}/art-birthday-parties`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/gallery`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/faq`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    ...blogArticles.map((article) => ({ url: `${baseUrl}/blog/${article.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${baseUrl}/contact`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${baseUrl}/sewing`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/flyer`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
