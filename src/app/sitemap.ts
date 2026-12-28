import type { MetadataRoute } from "next";
import { jobs } from "@/lib/careers";
import { services } from "@/lib/content";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://shedex.com";
const routes = ["", "/services", "/solutions", "/network", "/list-your-warehouse", "/about", "/careers", "/faq", "/contact", "/legal"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...routes.map((r) => ({ url: `${base}${r}` })),
    ...services.map((s) => ({ url: `${base}/services/${s.slug}` })),
    ...jobs.map((j) => ({ url: `${base}/careers/${j.slug}` })),
  ];
}
