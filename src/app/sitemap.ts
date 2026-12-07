import type { MetadataRoute } from "next";
import { services } from "@/lib/content";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://shedex.com";
const routes = ["", "/services", "/solutions", "/network", "/list-your-warehouse", "/about", "/faq", "/contact", "/legal"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...routes.map((r) => ({ url: `${base}${r}` })),
    ...services.map((s) => ({ url: `${base}/services/${s.slug}` })),
  ];
}
