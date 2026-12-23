import type { MetadataRoute } from "next";
import { projects } from "@/lib/data/project";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/work",
    ...projects.map((project) => `/work/${project.id}`),
    "/about",
    "/contact",
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
