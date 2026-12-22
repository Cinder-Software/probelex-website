import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/about/` },
    { url: `${SITE_URL}/products/` },
    { url: `${SITE_URL}/contact/` },
    { url: `${SITE_URL}/privacy/` },
    { url: `${SITE_URL}/cookies/` },
    { url: `${SITE_URL}/terms/` },
    { url: `${SITE_URL}/company-information/` },
  ];
}
