import type { MetadataRoute } from "next";
import { SITE, SOLUTIONS, SUITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ["", "/platform", "/solutions", "/arimalite", "/arimarun", "/arimapods", "/about", "/pilot", "/contact", "/privacy", "/terms", ...SOLUTIONS.map((s) => s.href), ...SUITE.map((s) => s.href)].map((p) => ({
    url: `${SITE.url}${p}`,
    lastModified: now,
    priority: p === "" ? 1 : 0.7,
  }));
}
