import type { MetadataRoute } from "next";

import { contactLinks } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [contactLinks.site, `${contactLinks.site}/ar`].map(url => ({ url }));
}
