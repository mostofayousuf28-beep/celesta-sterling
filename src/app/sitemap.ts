import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/caseStudies";
import { posts } from "@/content/posts";
import { services } from "@/content/services";
import { tools } from "@/content/tools";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    "/",
    "/about",
    "/case-studies",
    "/insights",
    "/tools",
    "/contact",
    "/privacy",
    ...services.map((s) => `/services/${s.slug}`),
    ...caseStudies.map((c) => `/case-studies/${c.slug}`),
    ...posts.map((p) => `/insights/${p.slug}`),
    ...tools.map((t) => `/tools/${t.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p === "/" ? "" : p}`, lastModified: now, priority: p === "/" ? 1 : 0.7 }));
}
