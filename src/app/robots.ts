import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    // The old WordPress install was hacked in spring 2026 and seeded Google
    // with thousands of spam URLs. Search Console (2026-11-26) still shows
    // Google crawling ~1,700 of them, almost all `/?item=<id>` and `/?e=<id>`
    // homepage variants. GitHub Pages ignores query strings and serves the
    // homepage for each, so they cannot be 404'd here; blocking the patterns
    // stops Google spending its crawl budget on them instead of real pages.
    // No real page on this site uses either parameter.
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/*?item=", "/*?e="],
    },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
