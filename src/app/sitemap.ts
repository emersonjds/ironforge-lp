import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/product";

export const dynamic = "force-static";

const LAST_MODIFIED = "2026-12-14";

const sitemap = (): MetadataRoute.Sitemap =>
  ["/", "/privacidade/", "/termos/"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: LAST_MODIFIED,
  }));

export default sitemap;
