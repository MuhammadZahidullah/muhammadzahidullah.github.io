import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { pages, site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map(({ href }) => ({ url: `${site.url}${href}` })),
    ...projects.map(({ slug }) => ({ url: `${site.url}/projects/${slug}/` })),
  ];
}
