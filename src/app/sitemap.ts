import type { MetadataRoute } from "next";
import { site, services } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", "/reviews", "/appointments", "/contact", ...services.map((s) => `/services/${s.slug}`)];
  return paths.map((p) => ({ url: `${site.siteUrl}${p}`, lastModified: new Date() }));
}
