import { SITE } from "@/lib/seo";

// Generates /robots.txt. Tells search engines what they can crawl
// and points them at the sitemap.

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/font-test",    // temporary build-time tool, no SEO value
          "/_next/",
          "/api/",
        ],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
