import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const routes = [
    "/",
    "/products/",
    "/free-workflows/",
    "/15-ai-marketing-workflows/",
    "/about/",
    "/contact/",
    "/faq/",
    "/privacy-policy/",
    "/terms-and-conditions/",
    "/refund-policy/",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "/" || route === "/products/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.includes("workflows") || route === "/products/" ? 0.9 : 0.7,
  }));
}
