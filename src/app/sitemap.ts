import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url.replace(/\/$/, "");
  return [
    { url: `${base}/`, lastModified: "2026-12-21", changeFrequency: "daily", priority: 1.0 },
    { url: `${base}/loadout-builder`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/s-rank-guide`, lastModified: "2026-12-21", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/soft-objectives`, lastModified: "2026-12-22", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/officer-traits`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/dlc-missions`, lastModified: "2026-12-22", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/weapons-gear`, lastModified: "2026-12-22", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/warrants-spinoff`, lastModified: "2026-12-22", changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/mods-fixes`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/crossplay-console-updates`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/about`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/privacy`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/contact`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.3 },
  ];
}
